import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { Logger, ResponseFormatter } from '@skillswap/common';

dotenv.config();

const app = express();
const PORT = process.env.SESSION_SERVICE_PORT || 3003;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    service: 'session-service',
    timestamp: new Date().toISOString()
  });
});

// Session endpoints (stubs)
app.get('/api/sessions', (req, res) => {
  res.json(ResponseFormatter.success([]));
});

app.post('/api/sessions', (req, res) => {
  res.json(ResponseFormatter.success({ message: 'Session created (stub)' }));
});

app.listen(PORT, () => {
  Logger.info(\Session Service running on port \\);
});
