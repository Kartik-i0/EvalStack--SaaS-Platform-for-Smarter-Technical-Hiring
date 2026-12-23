import { Router } from 'express';
import { handleGetHealth } from './health.controller.js';

const healthRouter = Router();

healthRouter.get('/', handleGetHealth);

export { healthRouter };
