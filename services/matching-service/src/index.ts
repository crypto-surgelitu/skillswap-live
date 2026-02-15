import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Logger, AppError, ResponseFormatter } from '@skillswap/common';
import { matchingRoutes } from './routes/matching.routes';
import { queueRoutes } from './routes/queue.routes';

dotenv.config();

const app = express();
const PORT = process.env.MATCHING_SERVICE_PORT || 3002;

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
  res.json({ status: 'healthy', service: 'matching-service' });
});

// Routes
app.use('/api/matching', matchingRoutes);
app.use('/api/queue', queueRoutes);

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

app.listen(PORT, () => {
  Logger.info(\✅ Matching Service running on port \\);
});
