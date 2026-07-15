// @reloop/backend — Morgan HTTP request logger middleware with Winston stream

import morgan from 'morgan';
import { config } from '../config';
import { morganStream } from '../utils/logger';

// ─── Morgan Format ────────────────────────────────────────────────────────────

const morganFormat = config.isDevelopment ? 'dev' : 'combined';

export const httpLoggerMiddleware = morgan(morganFormat, {
  stream: morganStream,
  // Skip health check endpoint to reduce noise in logs
  skip: (req) => req.url === '/api/v1/health',
});
