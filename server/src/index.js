import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { generalLimiter } from './middleware/rateLimiters.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import healthRouter from './routes/health.js';
import contactRouter from './routes/contact.js';
import adminRouter from './routes/admin.js';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: CLIENT_ORIGIN.split(',').map((o) => o.trim()),
    methods: ['GET', 'POST', 'PATCH'],
    allowedHeaders: ['Content-Type', 'x-admin-token'],
  })
);
app.use(express.json({ limit: '10kb' }));
app.use('/api', generalLimiter);

app.use('/api/health', healthRouter);
app.use('/api/contact', contactRouter);
app.use('/api/admin/messages', adminRouter);

app.use(notFoundHandler);
app.use(errorHandler);

let server;

async function start() {
  await connectDB();
  server = app.listen(PORT, () => {
    console.log(`API server listening on http://localhost:${PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.connection.close();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
