const express = require('express');
const app = express();
const db = require('./src/models/db');
require('dotenv').config();

app.use(express.json());

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/urls', require('./src/routes/url.routes'));

// Redirect route
app.get('/:shortCode', require('./src/controllers/url.controller').redirectUrl);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});