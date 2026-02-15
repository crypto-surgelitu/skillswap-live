import { Router } from 'express';
import { NotificationController } from '../controllers/notification.controller';
import { emailService } from '../services/email.service';

const router = Router();
const notificationController = new NotificationController();

// Notification routes
router.post('/send', notificationController.sendNotification);
router.get('/user/:userId', notificationController.getUserNotifications);
router.put('/:notificationId/read', notificationController.markAsRead);

// Email test endpoint
router.post('/email/test', async (req, res) => {
  try {
    const { to, type, data } = req.body;
    
    let result;
    switch (type) {
      case 'welcome':
        result = await emailService.sendWelcomeEmail(to, data.userName, data.tenantName);
        break;
      case 'session':
        result = await emailService.sendSessionConfirmation(to, data);
        break;
      case 'payment':
        result = await emailService.sendPaymentReceipt(to, data);
        break;
      case 'reset':
        result = await emailService.sendPasswordReset(to, data.resetLink, data.userName);
        break;
      default:
        return res.status(400).json({ error: 'Invalid email type' });
    }
    
    res.json({ success: result.success, message: 'Email sent successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to send email' });
  }
});

export { router as notificationRoutes };
