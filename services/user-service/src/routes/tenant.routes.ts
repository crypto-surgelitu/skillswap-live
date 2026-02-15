import { Router } from 'express';
import { TenantController } from '../controllers/tenant.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();
const tenantController = new TenantController();

// Public tenant creation (sign-up)
router.post('/', tenantController.createTenant);

// Authenticated tenant management
router.use(authenticate);
router.get('/me', tenantController.getCurrentTenant);
router.put('/me', requireRole('admin'), tenantController.updateTenant);
router.put('/me/branding', requireRole('admin'), tenantController.updateBranding);
router.get('/me/usage', requireRole('admin', 'manager'), tenantController.getUsageStats);

export { router as tenantRoutes };
