import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';

const app = createApp();

const server = app.listen(env.API_PORT, () => {
  logger.info('API server started', {
    port: env.API_PORT,
    environment: env.NODE_ENV,
  });
});

function handleShutdown(signal: NodeJS.Signals): void {
  logger.info('Shutting down API server', { signal });
  server.close((error) => {
    if (error) {
      logger.error('Error while closing API server', { error: error.message });
      process.exit(1);
    }
    process.exit(0);
  });
}

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));
