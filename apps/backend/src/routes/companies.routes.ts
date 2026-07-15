// @reloop/backend — Corporate company routes

import { Router } from 'express';
import { CompanyController } from '../controllers/company.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';

const router: Router = Router();
const controller = new CompanyController();

// GET /api/v1/companies
router.get('/', authenticate, authorize('admin'), controller.listCompanies);

// GET /api/v1/companies/:id
router.get('/:id', authenticate, controller.getCompanyById);

// POST /api/v1/companies
router.post('/', controller.registerCompany);

// PUT /api/v1/companies/:id
router.put('/:id', authenticate, controller.updateCompany);

// DELETE /api/v1/companies/:id
router.delete('/:id', authenticate, authorize('admin'), controller.deleteCompany);

// GET /api/v1/companies/:id/employees
router.get('/:id/employees', authenticate, controller.listEmployees);

// POST /api/v1/companies/:id/employees/invite
router.post('/:id/employees/invite', authenticate, controller.inviteEmployee);

export default router;

