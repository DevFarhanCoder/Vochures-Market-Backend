import { createServer } from 'http';
import { createApp } from './app';
import { config } from './config';
import { logger } from './utils/logger';

const app = createApp();
const server = createServer(app);

server.listen(config.port, () => {
  logger.info(`API listening on http://localhost:${config.port}`);
});
