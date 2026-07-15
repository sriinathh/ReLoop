// @reloop/backend — Blog / content routes

import { Router } from 'express';
import { BlogController } from '../controllers/blog.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { uploadSingle } from '../middleware/upload.middleware';

const router: Router = Router();
const controller = new BlogController();

// GET /api/v1/blog — public list of published posts
router.get('/', controller.listPosts);

// GET /api/v1/blog/:slug — public single post by slug
router.get('/:slug', controller.getPostBySlug);

// POST /api/v1/blog — admin: create post
router.post(
  '/',
  authenticate,
  authorize('admin', 'editor'),
  uploadSingle('coverImage'),
  controller.createPost,
);

// PUT /api/v1/blog/:id — admin: update post
router.put('/:id', authenticate, authorize('admin', 'editor'), controller.updatePost);

// DELETE /api/v1/blog/:id — admin: delete post
router.delete('/:id', authenticate, authorize('admin'), controller.deletePost);

// PATCH /api/v1/blog/:id/publish — admin: publish/unpublish post
router.patch('/:id/publish', authenticate, authorize('admin', 'editor'), controller.togglePublish);

export default router;

