import express from 'express';
import { Logger, ResponseFormatter } from '@skillswap/common';

const app = express();
const PORT = process.env.MATCHING_SERVICE_PORT || 3002;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'matching-service' });
});

app.get('/api/experts', (req, res) => {
  res.json(ResponseFormatter.success([]));
});

app.listen(PORT, () => Logger.info(\Matching Service on port \\));
