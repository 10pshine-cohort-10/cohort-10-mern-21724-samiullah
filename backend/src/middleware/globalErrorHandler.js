import logger from "../config/logger.js";

const globalErrorHandler = (error, req, res, next) => {
  error.statusCode = error.statusCode || 500;
  const isClientError = error.statusCode >= 400 && error.statusCode < 500;
  const statusLabel = isClientError ? 'fail' : 'error';
  logger.error(
    {
      method: req.method,
      url: req.originalUrl,
      statusCode: error.statusCode,
      error,
    },
    error.message || "Server Error",
  );
  error.status = error.status || "error";
  res.status(error.statusCode).json({
    status: error.status,
    statusCode: error.statusCode,
    message: isClientError ? error.message : 'Internal Server Error',
  });
};

export default globalErrorHandler;
