// @reloop/backend — Winston logger with Console + File transports

import winston from 'winston';
import path from 'path';

const { combine, timestamp, errors, json, colorize, simple } = winston.format;

// ─── Log Directory ────────────────────────────────────────────────────────────

const LOG_DIR = path.join(process.cwd(), 'logs');

// ─── Logger Instance ──────────────────────────────────────────────────────────

export const logger = winston.createLogger({
  level: process.env['NODE_ENV'] === 'production' ? 'info' : 'debug',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    errors({ stack: true }),
    json(),
  ),
  defaultMeta: { service: 'reloop-backend' },
  transports: [
    // ── Console transport ──────────────────────────────────────────────────
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        simple(),
      ),
      silent: process.env['NODE_ENV'] === 'test',
    }),

    // ── File transport: all logs ──────────────────────────────────────────
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'combined.log'),
      maxsize: 5 * 1024 * 1024, // 5 MB
      maxFiles: 5,
    }),

    // ── File transport: error logs only ───────────────────────────────────
    new winston.transports.File({
      filename: path.join(LOG_DIR, 'error.log'),
      level: 'error',
      maxsize: 5 * 1024 * 1024, // 5 MB
      maxFiles: 5,
    }),
  ],
  exitOnError: false,
});

// ─── Morgan-compatible Stream ─────────────────────────────────────────────────

export const morganStream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};
