import express from 'express';
import { Logger, ResponseFormatter } from '@skillswap/common';

const app = express();
const PORT = process.env.ANALYTICS_SERVICE_PORT || 3006;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'analytics-service' });
});

app.get('/api/analytics', (req, res) => {
  res.json(ResponseFormatter.success({ metrics: {} }));
});

app.listen(PORT, () => Logger.info(\Analytics Service on port \\));
