import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';

const router = Router();
const notificationController = new NotificationController();

// All routes require authentication (TODO: add middleware)
router.post('/send', notificationController.sendNotification);
router.post('/email', notificationController.sendEmail);
router.get('/online-users', notificationController.getOnlineUsers);
router.post('/broadcast', notificationController.broadcastToTenant);
router.post('/session', notificationController.sendSessionNotification);
router.get('/me', notificationController.getUserNotifications);
router.put('/:id/read', notificationController.markAsRead);
router.put('/mark-all-read', notificationController.markAllAsRead);

export { router as notificationRoutes };
