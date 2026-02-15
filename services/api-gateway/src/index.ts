import express, { Request, Response, NextFunction } from 'express';
import { createProxyMiddleware, Options } from 'http-proxy-middleware';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { Logger, ResponseFormatter } from '@skillswap/common';

dotenv.config();

const app = express();
const PORT = process.env.API_GATEWAY_PORT || 3000;

// Service URLs
const SERVICES = {
  user: process.env.USER_SERVICE_URL || 'http://localhost:3001',
  matching: process.env.MATCHING_SERVICE_URL || 'http://localhost:3002',
  session: process.env.SESSION_SERVICE_URL || 'http://localhost:3003',
  payment: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3004',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005',
  analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3006'
};

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false
});

app.use('/api/', limiter);

// Request logging
app.use((req: Request, res: Response, next: NextFunction) => {
  Logger.info(\[\] \\, {
    ip: req.ip,
    userAgent: req.headers['user-agent']
  });
  next();
});

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    service: 'api-gateway',
    timestamp: new Date().toISOString(),
    services: {
      user: SERVICES.user,
      matching: SERVICES.matching,
      session: SERVICES.session,
      payment: SERVICES.payment,
      notification: SERVICES.notification,
      analytics: SERVICES.analytics
    }
  });
});

// API Documentation
app.get('/', (req: Request, res: Response) => {
  res.json({
    name: 'SkillSwap Live API Gateway',
    version: '1.0.0',
    description: 'B2B SaaS Platform for Real-Time Expert Consultations',
    endpoints: {
      auth: '/api/auth/*',
      users: '/api/users/*',
      tenants: '/api/tenants/*',
      sessions: '/api/sessions/*',
      payments: '/api/payments/*',
      notifications: '/api/notifications/*',
      analytics: '/api/analytics/*'
    },
    documentation: '/api/docs'
  });
});

// Proxy configuration with error handling
const createProxy = (target: string, pathRewrite?: any): Options => ({
  target,
  changeOrigin: true,
  pathRewrite,
  onError: (err, req, res) => {
    Logger.error(\Proxy error to \\, err);
    (res as Response).status(503).json(
      ResponseFormatter.error('Service temporarily unavailable', 'SERVICE_UNAVAILABLE', 503)
    );
  },
  onProxyReq: (proxyReq, req, res) => {
    // Forward original headers
    proxyReq.setHeader('X-Forwarded-Host', req.headers.host || '');
    proxyReq.setHeader('X-Forwarded-Proto', req.protocol);
    proxyReq.setHeader('X-Real-IP', req.ip || '');
  }
});

// Route proxies to microservices

// User Service (Auth, Users, Tenants)
app.use('/api/auth', createProxyMiddleware(createProxy(SERVICES.user)));
app.use('/api/users', createProxyMiddleware(createProxy(SERVICES.user)));
app.use('/api/tenants', createProxyMiddleware(createProxy(SERVICES.user)));

// Matching Service (Expert discovery, scheduling)
app.use('/api/experts', createProxyMiddleware(createProxy(SERVICES.matching, {
  '^/api/experts': '/api/experts'
})));
app.use('/api/matching', createProxyMiddleware(createProxy(SERVICES.matching)));

// Session Service (WebRTC, sessions)
app.use('/api/sessions', createProxyMiddleware(createProxy(SERVICES.session)));

// Payment Service (Subscriptions, billing)
app.use('/api/payments', createProxyMiddleware(createProxy(SERVICES.payment)));

// Notification Service
app.use('/api/notifications', createProxyMiddleware(createProxy(SERVICES.notification)));

// Analytics Service
app.use('/api/analytics', createProxyMiddleware(createProxy(SERVICES.analytics)));

// WebSocket proxy for Notification Service
const wsProxy = createProxyMiddleware({
  target: SERVICES.notification,
  changeOrigin: true,
  ws: true,
  logLevel: 'debug'
});

app.use('/socket.io', wsProxy);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json(
    ResponseFormatter.error(\Route not found: \\, 'NOT_FOUND', 404)
  );
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  Logger.error('Gateway error', err);
  res.status(500).json(
    ResponseFormatter.error('Internal gateway error', 'GATEWAY_ERROR', 500)
  );
});

// Start server
const server = app.listen(PORT, () => {
  Logger.info(\API Gateway running on port \\);
  Logger.info('Service routing:');
  Logger.info(\  - User Service: \\);
  Logger.info(\  - Matching Service: \\);
  Logger.info(\  - Session Service: \\);
  Logger.info(\  - Payment Service: \\);
  Logger.info(\  - Notification Service: \\);
  Logger.info(\  - Analytics Service: \\);
});

// Handle WebSocket upgrade
server.on('upgrade', wsProxy.upgrade as any);

export default app;
