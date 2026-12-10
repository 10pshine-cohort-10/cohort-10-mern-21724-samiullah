import app from './app.js'
import logger from './config/logger.js';
const PORT = process.env.PORT || 9090;

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});