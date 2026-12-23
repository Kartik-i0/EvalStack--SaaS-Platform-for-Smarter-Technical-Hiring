import { createWorkerRunner } from './services/worker-runner.service.js';

const workerRunner = createWorkerRunner();

workerRunner.start();

process.on('SIGTERM', () => workerRunner.stop('SIGTERM'));
process.on('SIGINT', () => workerRunner.stop('SIGINT'));
