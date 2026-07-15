// @reloop/backend — Express Request type augmentation

import 'express';

declare global {
  namespace Express {
    interface Request {
      /** Authenticated user attached by the auth middleware */
      user?: {
        id: string;
        role: string;
        email?: string;
      };
    }
  }
}

// Ensure this file is treated as a module
export {};
