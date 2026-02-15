import { Router } from 'express';
import { QueueController } from '../controllers/queue.controller';

const router = Router();
const queueController = new QueueController();

// Join queue
router.post('/join', queueController.joinQueue);

// Leave queue
router.post('/leave', queueController.leaveQueue);

// Get queue status
router.get('/status/:queueId', queueController.getQueueStatus);

// Get user position
router.get('/position/:userId', queueController.getUserPosition);

export { router as queueRoutes };
