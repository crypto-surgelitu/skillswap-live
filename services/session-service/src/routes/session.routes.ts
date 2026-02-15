import { Router } from 'express';
import { SessionController } from '../controllers/session.controller';

const router = Router();
const sessionController = new SessionController();

router.post('/create', sessionController.createSession);
router.get('/:sessionId', sessionController.getSession);
router.put('/:sessionId/start', sessionController.startSession);
router.put('/:sessionId/end', sessionController.endSession);
router.get('/:sessionId/status', sessionController.getSessionStatus);

export { router as sessionRoutes };
