import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Logger, AppError, ResponseFormatter } from '@skillswap/common';
import { userRoutes } from './routes/user.routes';
import { authRoutes } from './routes/auth.routes';
import { tenantRoutes } from './routes/tenant.routes';

dotenv.config();

const app = express();
const PORT = process.env.USER_SERVICE_PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
  Logger.info(\\ \\, { 
    ip: req.ip,
    userAgent: req.headers['user-agent']
  });
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'healthy', 
    service: 'user-service',
    timestamp: new Date().toISOString()
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/tenants', tenantRoutes);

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
  Logger.info(\User Service running on port \\);
});

export default app;
