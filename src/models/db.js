const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.connect()
  .then(() => console.log('PostgreSQL connected successfully! ✅'))
  .catch((err) => console.log('Connection failed ❌', err));


module.exports = pool;