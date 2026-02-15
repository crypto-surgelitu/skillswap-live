import { Router } from 'express';
import { PaymentController } from '../controllers/payment.controller';

const router = Router();
const paymentController = new PaymentController();

// Public routes
router.get('/plans', paymentController.getPlans);
router.post('/webhook', paymentController.handleWebhook);

// Authenticated routes (TODO: add auth middleware)
router.post('/subscriptions', paymentController.createSubscription);
router.get('/subscriptions/me', paymentController.getSubscription);
router.delete('/subscriptions/me', paymentController.cancelSubscription);
router.post('/orders', paymentController.createOrder);
router.post('/orders/:orderId/capture', paymentController.capturePayment);
router.get('/invoices', paymentController.getInvoices);
router.get('/payment-methods', paymentController.getPaymentMethods);

export { router as paymentRoutes };
