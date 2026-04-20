const express = require('express');
const app = express();

// Middleware - lets express read JSON request bodies
app.use(express.json());

// Test route - just to make sure everything works
app.get('/', (req, res) => {
  res.json({ message: 'Finance API is running' });
});

module.exports = app;