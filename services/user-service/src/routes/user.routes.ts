import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();
const userController = new UserController();

// All user routes require authentication
router.use(authenticate);

// User management
router.get('/me', userController.getCurrentUser);
router.put('/me', userController.updateProfile);
router.get('/', requireRole('admin', 'manager'), userController.listUsers);
router.get('/:id', userController.getUserById);
router.post('/', requireRole('admin'), userController.createUser);
router.put('/:id', requireRole('admin', 'manager'), userController.updateUser);
router.delete('/:id', requireRole('admin'), userController.deleteUser);

// Expert management
router.get('/experts/available', userController.getAvailableExperts);
router.put('/me/expert-profile', userController.updateExpertProfile);
router.put('/me/availability', userController.updateAvailability);

export { router as userRoutes };
