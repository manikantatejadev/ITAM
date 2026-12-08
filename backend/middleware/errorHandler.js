const path = require('path');

function notFoundHandler(req, res) {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'Endpoint not found' });
  }
  return res.sendFile(path.join(__dirname, '../../frontend/public/login.html'));
}

function errorHandler(err, req, res, _next) {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
}

module.exports = { notFoundHandler, errorHandler };
