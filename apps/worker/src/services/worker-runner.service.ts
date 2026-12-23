import { env } from '../config/env.js';
import { logger } from '../lib/logger.js';

export interface WorkerRunner {
  start: () => void;
  stop: (signal: NodeJS.Signals) => void;
}

export function createWorkerRunner(): WorkerRunner {
  let heartbeatTimer: NodeJS.Timeout | undefined;
  let isShuttingDown = false;

  const start = (): void => {
    logger.info('Worker started', {
      workerName: env.WORKER_NAME,
      environment: env.NODE_ENV,
      heartbeatIntervalMs: env.WORKER_HEARTBEAT_INTERVAL_MS,
    });

    // Keeps the starter worker process alive until BullMQ jobs are wired in a later phase.
    heartbeatTimer = setInterval(() => {
      if (isShuttingDown) {
        return;
      }
      logger.info('Worker heartbeat', {
        workerName: env.WORKER_NAME,
        uptimeSeconds: Math.round(process.uptime()),
      });
    }, env.WORKER_HEARTBEAT_INTERVAL_MS);
  };

  const stop = (signal: NodeJS.Signals): void => {
    if (isShuttingDown) {
      return;
    }
    isShuttingDown = true;

    if (heartbeatTimer !== undefined) {
      clearInterval(heartbeatTimer);
    }

    logger.info('Worker stopped gracefully', {
      workerName: env.WORKER_NAME,
      signal,
    });
    process.exit(0);
  };

  return { start, stop };
}
