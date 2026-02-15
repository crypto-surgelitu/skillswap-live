import express, { Request, Response, NextFunction } from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Logger, AppError, ResponseFormatter } from '@skillswap/common';
import { notificationRoutes } from './routes/notification.routes';
import { WebSocketService } from './services/websocket.service';
import { setWebSocketService } from './controllers/notification.controller';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const PORT = process.env.NOTIFICATION_SERVICE_PORT || 3005;

// Initialize Socket.IO with CORS
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3001',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Initialize WebSocket service
const wsService = new WebSocketService(io);
setWebSocketService(wsService);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
  Logger.info(\\ \\);
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'healthy', 
    service: 'notification-service',
    websocket: 'active',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/notifications', notificationRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json(ResponseFormatter.error('Route not found', 'NOT_FOUND', 404));
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  Logger.error('Error occurred', err);
  
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(
      ResponseFormatter.error(err.message, err.code, err.statusCode)
    );
  }

  res.status(500).json(
    ResponseFormatter.error('Internal server error', 'INTERNAL_ERROR', 500)
  );
});

// Start server
httpServer.listen(PORT, () => {
  Logger.info(\Notification Service running on port \\);
  Logger.info(\WebSocket server ready at ws://localhost:\\);
});

export default app;
