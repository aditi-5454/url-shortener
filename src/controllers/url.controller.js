

const pool = require('../models/db');
const generateShortCode = require('../utils/generateShortCode');

// SHORTEN URL
exports.shortenUrl = async (req, res) => {
  const { original_url, custom_alias, expires_at } = req.body;
  const short_code = custom_alias || generateShortCode();

  try {
    const result = await pool.query(
      `INSERT INTO urls (user_id, original_url, short_code, custom_alias, expires_at)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [req.userId, original_url, short_code, custom_alias || null, expires_at || null]
    );
    res.status(201).json({
      short_url: `${process.env.BASE_URL}/${short_code}`,
      data: result.rows[0]
    });
  } catch (err) {
    res.status(400).json({ error: 'Alias already taken or invalid URL' });
  }
};

// REDIRECT + TRACK CLICK
exports.redirectUrl = async (req, res) => {
  const { shortCode } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM urls WHERE short_code = $1', [shortCode]
    );
    if (!result.rows[0]) return res.status(404).json({ error: 'URL not found' });

    const url = result.rows[0];

    // Check expiry
    if (url.expires_at && new Date() > new Date(url.expires_at)) {
      return res.status(410).json({ error: 'URL expired' });
    }

    // Track click
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const device = req.headers['user-agent']?.includes('Mobile') ? 'mobile' : 'desktop';
    await pool.query(
      'INSERT INTO clicks (url_id, ip_address, device_type) VALUES ($1, $2, $3)',
      [url.id, ip, device]
    );

    res.redirect(url.original_url);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// GET ANALYTICS
exports.getAnalytics = async (req, res) => {
  const { shortCode } = req.params;
  try {
    const urlResult = await pool.query(
      'SELECT * FROM urls WHERE short_code = $1 AND user_id = $2',
      [shortCode, req.userId]
    );
    if (!urlResult.rows[0]) return res.status(404).json({ error: 'Not found' });

    const clicks = await pool.query(
      `SELECT 
        COUNT(*) as total_clicks,
        COUNT(CASE WHEN device_type = 'mobile' THEN 1 END) as mobile_clicks,
        COUNT(CASE WHEN device_type = 'desktop' THEN 1 END) as desktop_clicks
       FROM clicks WHERE url_id = $1`,
      [urlResult.rows[0].id]
    );

    res.json({
      url: urlResult.rows[0],
      analytics: clicks.rows[0]
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// GET ALL MY URLs
exports.getMyUrls = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM urls WHERE user_id = $1 ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};