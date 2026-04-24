/**
 * Catch-all 404 middleware — must be registered AFTER all routes
 */
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

/**
 * Global error handler — must be the LAST middleware (4 params)
 */
const errorHandler = (err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('🔥 Global Error:', err.stack || err.message);

  const statusCode = err.statusCode || res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = { notFound, errorHandler };
