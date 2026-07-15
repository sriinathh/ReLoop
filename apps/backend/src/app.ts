// @reloop/backend — Express application factory

import express, { Application } from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import { corsMiddleware } from './middleware/cors.middleware';
import { httpLoggerMiddleware } from './middleware/logger.middleware';
import { globalRateLimit } from './middleware/rate-limit.middleware';
import { errorMiddleware, notFoundMiddleware } from './middleware/error.middleware';
import { createApiRouter } from './routes';
import { config } from './config';

// ─── Swagger Configuration ────────────────────────────────────────────────────

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ReLoop API',
      version: '1.0.0',
      description: 'Enterprise-grade AI-powered smart recycling platform API',
      contact: {
        name: 'ReLoop Team',
        email: 'dev@reloop.app',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}/api/v1`,
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [{ BearerAuth: [] }],
  },
  apis: ['./src/routes/*.ts', './src/controllers/*.ts'],
};

// ─── App Factory ──────────────────────────────────────────────────────────────

export function createApp(): Application {
  const app = express();

  // ── Trust proxy (for rate limiting behind load balancers) ──────────────────
  app.set('trust proxy', 1);

  // ── Security headers ───────────────────────────────────────────────────────
  app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  }));

  // ── CORS ───────────────────────────────────────────────────────────────────
  app.use(corsMiddleware);

  // ── Response compression ───────────────────────────────────────────────────
  app.use(compression());

  // ── HTTP request logger ────────────────────────────────────────────────────
  app.use(httpLoggerMiddleware);

  // ── Global rate limit ──────────────────────────────────────────────────────
  app.use(globalRateLimit);

  // ── Body parsers ───────────────────────────────────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // ── Cookie parser ──────────────────────────────────────────────────────────
  app.use(cookieParser());

  // ── API routes ─────────────────────────────────────────────────────────────
  app.use('/api/v1', createApiRouter());

  // ── Swagger UI ─────────────────────────────────────────────────────────────
  if (!config.isProduction) {
    const swaggerSpec = swaggerJsdoc(swaggerOptions);
    app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
      customSiteTitle: 'ReLoop API Docs',
      customCss: '.swagger-ui .topbar { background-color: #10B981; }',
    }));
  }

  // ── 404 handler ────────────────────────────────────────────────────────────
  app.use(notFoundMiddleware);

  // ── Global error handler (must be last) ────────────────────────────────────
  app.use(errorMiddleware);

  return app;
}
