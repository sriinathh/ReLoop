// @reloop/backend — Multer file upload middleware with memory storage

import multer, { StorageEngine, FileFilterCallback } from 'multer';
import type { Request, RequestHandler } from 'express';
import { ValidationError } from '../utils/errors';

// ─── Storage ──────────────────────────────────────────────────────────────────

/** Use memory storage — Cloudinary SDK handles actual upload from buffer */
const storage: StorageEngine = multer.memoryStorage();

// ─── File Filter ──────────────────────────────────────────────────────────────

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
];

function fileFilter(
  _req: Request,
  file: Express.Multer.File,
  callback: FileFilterCallback,
): void {
  if (allowedMimeTypes.includes(file.mimetype)) {
    callback(null, true);
  } else {
    callback(
      new ValidationError(
        `File type '${file.mimetype}' is not allowed. Allowed types: ${allowedMimeTypes.join(', ')}`,
      ),
    );
  }
}

// ─── Base Multer Instance ─────────────────────────────────────────────────────

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10 MB per file
    files: 10,
  },
});

// ─── Named Exports ────────────────────────────────────────────────────────────

/** Middleware for uploading a single file under the given field name */
export function uploadSingle(field: string): RequestHandler {
  return upload.single(field);
}

/** Middleware for uploading multiple files under the given field name */
export function uploadMultiple(field: string, maxCount = 5): RequestHandler {
  return upload.array(field, maxCount) as unknown as RequestHandler;
}

/** Middleware for uploading files under multiple named fields */
export function uploadFields(fields: { name: string; maxCount?: number }[]): RequestHandler {
  return upload.fields(fields) as unknown as RequestHandler;
}
