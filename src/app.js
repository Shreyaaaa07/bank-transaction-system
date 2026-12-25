const express = require('express');

const app = express();

app.use(express.json());

// Basic health/test route
app.get('/', (req, res) => {
  res.send('Bank Transaction System API is running');
});

module.exports = app;