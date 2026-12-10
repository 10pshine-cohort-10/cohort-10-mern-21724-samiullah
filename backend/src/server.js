import app from './app.js'
import logger from './config/logger.js';

const PORT = process.env.PORT || 9090;

app.listen(PORT, (err) => {
  if (err) {
    logger.error({ err, port: PORT }, 'Failed to start server');
    process.exitCode = 1;
    return;
  }

  logger.info(`Server running on port ${PORT}`);
});