import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { Logger, AppError, ResponseFormatter } from '@skillswap/common';
import { sessionRoutes } from './routes/session.routes';
import { WebRTCService } from './services/webrtc.service';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.SESSION_SERVICE_PORT || 3003;

// Initialize WebRTC service
const webrtcService = new WebRTCService(io);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
  Logger.info(\[\] \\);
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy', service: 'session-service' });
});

// Routes
app.use('/api/sessions', sessionRoutes);

// Error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json(
      ResponseFormatter.error(err.message, err.statusCode)
    );
  }
  
  Logger.error('Unexpected error:', err);
  res.status(500).json(ResponseFormatter.error('Internal server error'));
});

httpServer.listen(PORT, () => {
  Logger.info(\✅ Session Service running on port \\);
});
