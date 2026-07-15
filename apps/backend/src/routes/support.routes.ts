// @reloop/backend — Support ticket routes

import { Router } from 'express';
import { SupportController } from '../controllers/support.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { uploadMultiple } from '../middleware/upload.middleware';

const router: Router = Router();
const controller = new SupportController();

router.use(authenticate);

// POST /api/v1/support — create a support ticket
router.post('/', uploadMultiple('attachments', 3), controller.createTicket);

// GET /api/v1/support — list tickets (user: own, admin: all)
router.get('/', controller.listTickets);

// GET /api/v1/support/:id
router.get('/:id', controller.getTicketById);

// PATCH /api/v1/support/:id/status — admin: update ticket status
router.patch('/:id/status', authorize('admin', 'support'), controller.updateTicketStatus);

// POST /api/v1/support/:id/reply — add a reply to a ticket
router.post('/:id/reply', controller.addReply);

// DELETE /api/v1/support/:id — admin: delete ticket
router.delete('/:id', authorize('admin'), controller.deleteTicket);

export default router;

