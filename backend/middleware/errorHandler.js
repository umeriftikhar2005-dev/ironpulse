// Central error handler. Express 5 automatically forwards errors thrown
// inside async route handlers to this function.
function errorHandler(err, req, res, next) {
  // Mongoose validation error (e.g. a required field is missing)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message });
  }
  // Invalid MongoDB id in the URL
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id' });
  }
  // Duplicate unique field (e.g. email already registered)
  if (err.code === 11000) {
    return res.status(400).json({ message: 'That value is already in use' });
  }

  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
}

module.exports = errorHandler;
