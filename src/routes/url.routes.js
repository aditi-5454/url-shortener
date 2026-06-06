const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const { shortenUrl, getAnalytics, getMyUrls } = require('../controllers/url.controller');

router.post('/shorten', auth, shortenUrl);
router.get('/my-urls', auth, getMyUrls);
router.get('/:shortCode/analytics', auth, getAnalytics);

module.exports = router;