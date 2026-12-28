export function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong";
  if (err.name === "ValidationError") { statusCode = 400; message = Object.values(err.errors).map(e => e.message).join(", "); }
  if (err.code === 11000) { statusCode = 409; message = "This value already exists"; }
  if (err.name === "CastError") { statusCode = 400; message = "Invalid resource ID"; }
  res.status(statusCode).json({ success: false, message, ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {}) });
}
