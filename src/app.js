const express = require('express');
const path = require('path');
const app = express();

// ─── Middleware ────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS) from the public folder
app.use(express.static(path.join(__dirname, '..', 'public')));

// ─── Routes ───────────────────────────────────────────────

// Home page — the dashboard HTML is served automatically by express.static above
// This JSON endpoint provides API access to home data
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to DevOps Web App! 🚀',
    version: '1.0.0',
    endpoints: {
      home: '/',
      health: '/health',
      info: '/info',
      api: '/api'
    }
  });
});

// Health check route — used by load balancers, Docker, and monitoring tools
app.get('/health', (req, res) => {
  const memMB = (process.memoryUsage().rss / 1024 / 1024).toFixed(1);
  res.status(200).json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    memoryUsage: memMB + ' MB'
  });
});

// Info route — returns app metadata
app.get('/info', (req, res) => {
  res.json({
    app: 'devops-webapp',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development',
    nodeVersion: process.version
  });
});

// 404 handler — catches any route that doesn't exist
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} does not exist`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong on the server'
  });
});

module.exports = app;
