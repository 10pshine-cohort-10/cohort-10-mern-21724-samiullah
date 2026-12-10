import logger from "../config/logger.js";

const globalErrorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || error.status || 500;
  const isClientError = statusCode >= 400 && statusCode < 500;
  const statusLabel = isClientError ? 'fail' : 'error';
  logger.error(
    {
      err:error,
      method: req.method,
      url: req.originalUrl,
      statusCode,
    },
    error.message || "Server Error",
  );
  res.status(statusCode).json({
    status: statusLabel,
    statusCode,
    message: isClientError ? error.message : 'Internal Server Error',
  });
};

export default globalErrorHandler;
