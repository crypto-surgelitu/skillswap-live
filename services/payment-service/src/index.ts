import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Logger, AppError, ResponseFormatter } from '@skillswap/common';
import { paymentRoutes } from './routes/payment.routes';

dotenv.config();

const app = express();
const PORT = process.env.PAYMENT_SERVICE_PORT || 3004;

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
    service: 'payment-service',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/payments', paymentRoutes);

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
app.listen(PORT, () => {
  Logger.info(\Payment Service running on port \\);
  Logger.info(\PayPal Mode: \\);
});

export default app;
