import { Request, Response, NextFunction } from 'express';
import { ResponseFormatter, Logger, ValidationError } from '@skillswap/common';
import { PayPalService } from '../services/paypal.service';

const paypalService = new PayPalService();

export class PaymentController {
  // Get pricing plans
  async getPlans(req: Request, res: Response, next: NextFunction) {
    try {
      const plans = [
        {
          id: 'starter',
          name: 'Starter Plan',
          price: 299,
          currency: 'USD',
          features: ['50 users', '100 consultation hours/month', 'Basic analytics', 'Email support'],
          maxUsers: 50
        },
        {
          id: 'professional',
          name: 'Professional Plan',
          price: 799,
          currency: 'USD',
          features: ['200 users', 'Unlimited hours', 'Advanced analytics', 'SSO integration', 'Priority support'],
          maxUsers: 200,
          popular: true
        },
        {
          id: 'enterprise',
          name: 'Enterprise Plan',
          price: null,
          currency: 'USD',
          features: ['Unlimited users', 'Custom integrations', 'White-label', 'Dedicated support', '24/7 support'],
          maxUsers: -1,
          contact: true
        }
      ];

      res.json(ResponseFormatter.success(plans));
    } catch (error) {
      next(error);
    }
  }

  // Create subscription
  async createSubscription(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const { planId, email, firstName, lastName } = req.body;

      if (!planId || !email) {
        throw new ValidationError('Plan ID and email are required');
      }

      // Get plan price
      const planPrices: any = {
        'starter': 299,
        'professional': 799
      };

      if (!planPrices[planId]) {
        throw new ValidationError('Invalid plan selected');
      }

      // TODO: Create PayPal subscription plan if not exists
      // For now, use a mock plan ID
      const paypalPlanId = 'P-MOCK-PLAN-ID';

      const subscription = await paypalService.createSubscription(paypalPlanId, {
        email,
        firstName,
        lastName
      });

      // TODO: Save subscription to database
      Logger.info(\Subscription created for tenant: \\);

      res.json(ResponseFormatter.success({
        subscriptionId: subscription.id,
        approvalUrl: subscription.links?.find((l: any) => l.rel === 'approve')?.href,
        status: subscription.status
      }));
    } catch (error) {
      next(error);
    }
  }

  // Create one-time payment order
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const { amount, description } = req.body;

      if (!amount || amount <= 0) {
        throw new ValidationError('Invalid amount');
      }

      const order = await paypalService.createOrder(amount);

      Logger.info(\Payment order created for tenant: \, amount: \\);

      res.json(ResponseFormatter.success({
        orderId: order.id,
        approvalUrl: order.links?.find((l: any) => l.rel === 'approve')?.href
      }));
    } catch (error) {
      next(error);
    }
  }

  // Capture payment
  async capturePayment(req: Request, res: Response, next: NextFunction) {
    try {
      const { orderId } = req.params;

      if (!orderId) {
        throw new ValidationError('Order ID is required');
      }

      const result = await paypalService.capturePayment(orderId);

      // TODO: Update database with payment info
      Logger.info(\Payment captured: \\);

      res.json(ResponseFormatter.success({
        captureId: result.id,
        status: result.status,
        amount: result.purchase_units?.[0]?.payments?.captures?.[0]?.amount
      }));
    } catch (error) {
      next(error);
    }
  }

  // Get subscription details
  async getSubscription(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;

      // TODO: Fetch subscription from database
      const mockSubscription = {
        id: 'sub_123',
        tenantId,
        plan: 'professional',
        status: 'active',
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        monthlyPrice: 799
      };

      res.json(ResponseFormatter.success(mockSubscription));
    } catch (error) {
      next(error);
    }
  }

  // Cancel subscription
  async cancelSubscription(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const { reason } = req.body;

      // TODO: Get PayPal subscription ID from database
      const paypalSubscriptionId = 'PAYPAL_SUB_ID';

      await paypalService.cancelSubscription(paypalSubscriptionId, reason || 'Customer request');

      // TODO: Update subscription in database
      Logger.info(\Subscription cancelled for tenant: \\);

      res.json(ResponseFormatter.success({
        message: 'Subscription cancelled successfully'
      }));
    } catch (error) {
      next(error);
    }
  }

  // Get invoices
  async getInvoices(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;
      const { page = 1, limit = 10 } = req.query;

      // TODO: Fetch invoices from database
      const invoices: any[] = [];
      const total = 0;

      res.json(ResponseFormatter.paginated(invoices, Number(page), Number(limit), total));
    } catch (error) {
      next(error);
    }
  }

  // PayPal webhook handler
  async handleWebhook(req: Request, res: Response, next: NextFunction) {
    try {
      const isValid = await paypalService.verifyWebhook(req.headers, req.body);

      if (!isValid) {
        Logger.warn('Invalid PayPal webhook signature');
        return res.status(400).json({ error: 'Invalid signature' });
      }

      const event = req.body;
      Logger.info(\PayPal webhook received: \\);

      switch (event.event_type) {
        case 'BILLING.SUBSCRIPTION.ACTIVATED':
          // TODO: Activate subscription in database
          Logger.info('Subscription activated', event.resource);
          break;

        case 'BILLING.SUBSCRIPTION.CANCELLED':
          // TODO: Cancel subscription in database
          Logger.info('Subscription cancelled', event.resource);
          break;

        case 'PAYMENT.SALE.COMPLETED':
          // TODO: Record payment in database
          Logger.info('Payment completed', event.resource);
          break;

        case 'BILLING.SUBSCRIPTION.PAYMENT.FAILED':
          // TODO: Handle failed payment
          Logger.warn('Payment failed', event.resource);
          break;

        default:
          Logger.info(\Unhandled webhook event: \\);
      }

      res.json({ received: true });
    } catch (error) {
      next(error);
    }
  }

  // Get payment methods
  async getPaymentMethods(req: Request, res: Response, next: NextFunction) {
    try {
      const tenantId = req.user!.tenantId;

      // TODO: Fetch payment methods from database
      const paymentMethods = [
        {
          id: 'pm_1',
          type: 'paypal',
          email: 'admin@example.com',
          isDefault: true
        }
      ];

      res.json(ResponseFormatter.success(paymentMethods));
    } catch (error) {
      next(error);
    }
  }
}
