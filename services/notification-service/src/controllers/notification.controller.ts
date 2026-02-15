import { Request, Response, NextFunction } from 'express';
import { ResponseFormatter, Logger } from '@skillswap/common';
import { WebSocketService } from '../services/websocket.service';
import { EmailService } from '../services/email.service';

let wsService: WebSocketService;
const emailService = new EmailService();

export function setWebSocketService(service: WebSocketService) {
  wsService = service;
}

export class NotificationController {
  // Send push notification to user
  async sendNotification(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, type, title, message, actionUrl } = req.body;
      const tenantId = req.user?.tenantId;

      // Send real-time notification via WebSocket
      await wsService.sendToUser(userId, 'notification', {
        type,
        title,
        message,
        actionUrl,
        timestamp: new Date()
      });

      // TODO: Store notification in database
      Logger.info(\Notification sent to user: \\);

      res.json(ResponseFormatter.success({ sent: true }));
    } catch (error) {
      next(error);
    }
  }

  // Send email notification
  async sendEmail(req: Request, res: Response, next: NextFunction) {
    try {
      const { to, subject, html, text } = req.body;

      await emailService.sendEmail({ to, subject, html, text });

      res.json(ResponseFormatter.success({ sent: true }));
    } catch (error) {
      next(error);
    }
  }

  // Get online users in tenant
  async getOnlineUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const onlineUsers = await wsService.getOnlineUsers(tenantId);

      res.json(ResponseFormatter.success({ onlineUsers }));
    } catch (error) {
      next(error);
    }
  }

  // Broadcast to tenant
  async broadcastToTenant(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const { event, data } = req.body;

      await wsService.sendToTenant(tenantId, event, data);

      res.json(ResponseFormatter.success({ broadcasted: true }));
    } catch (error) {
      next(error);
    }
  }

  // Send session notification
  async sendSessionNotification(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionId, event, data } = req.body;

      await wsService.sendToSession(sessionId, event, data);

      res.json(ResponseFormatter.success({ sent: true }));
    } catch (error) {
      next(error);
    }
  }

  // Get user notifications
  async getUserNotifications(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const { page = 1, limit = 20, unreadOnly = false } = req.query;

      // TODO: Fetch from database
      const notifications: any[] = [];
      const total = 0;

      res.json(ResponseFormatter.paginated(notifications, Number(page), Number(limit), total));
    } catch (error) {
      next(error);
    }
  }

  // Mark notification as read
  async markAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const userId = req.user!.userId;

      // TODO: Update in database
      Logger.info(\Notification marked as read: \\);

      res.json(ResponseFormatter.success({ updated: true }));
    } catch (error) {
      next(error);
    }
  }

  // Mark all as read
  async markAllAsRead(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;

      // TODO: Update in database
      Logger.info(\All notifications marked as read for user: \\);

      res.json(ResponseFormatter.success({ updated: true }));
    } catch (error) {
      next(error);
    }
  }
}
