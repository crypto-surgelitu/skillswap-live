import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validateTenant } from '../middleware/auth.middleware';

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/register', validateTenant, authController.register);
router.post('/login', validateTenant, authController.login);
router.post('/refresh', authController.refreshToken);
router.post('/forgot-password', validateTenant, authController.forgotPassword);
router.post('/reset-password', validateTenant, authController.resetPassword);

// SSO routes
router.get('/sso/saml', authController.samlLogin);
router.post('/sso/saml/callback', authController.samlCallback);

export { router as authRoutes };
