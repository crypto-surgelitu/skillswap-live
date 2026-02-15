import axios from 'axios';
import { Logger } from '@skillswap/common';

export class PayPalService {
  private clientId: string;
  private clientSecret: string;
  private baseURL: string;

  constructor() {
    this.clientId = process.env.PAYPAL_CLIENT_ID || '';
    this.clientSecret = process.env.PAYPAL_SECRET || '';
    const mode = process.env.PAYPAL_MODE || 'sandbox';
    this.baseURL = mode === 'sandbox' 
      ? 'https://api-m.sandbox.paypal.com'
      : 'https://api-m.paypal.com';
  }

  async getAccessToken(): Promise<string> {
    try {
      const auth = Buffer.from(\\:\\).toString('base64');
      
      const response = await axios.post(
        \\/v1/oauth2/token\,
        'grant_type=client_credentials',
        {
          headers: {
            'Authorization': \Basic \\,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      return response.data.access_token;
    } catch (error) {
      Logger.error('Failed to get PayPal access token', error);
      throw new Error('PayPal authentication failed');
    }
  }

  async createSubscriptionPlan(plan: {
    name: string;
    description: string;
    price: number;
    currency?: string;
  }) {
    try {
      const token = await this.getAccessToken();

      // Create product
      const productResponse = await axios.post(
        \\/v1/catalogs/products\,
        {
          name: plan.name,
          description: plan.description,
          type: 'SERVICE',
          category: 'SOFTWARE'
        },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      const productId = productResponse.data.id;

      // Create billing plan
      const planResponse = await axios.post(
        \\/v1/billing/plans\,
        {
          product_id: productId,
          name: plan.name,
          description: plan.description,
          billing_cycles: [
            {
              frequency: {
                interval_unit: 'MONTH',
                interval_count: 1
              },
              tenure_type: 'REGULAR',
              sequence: 1,
              total_cycles: 0,
              pricing_scheme: {
                fixed_price: {
                  value: plan.price.toString(),
                  currency_code: plan.currency || 'USD'
                }
              }
            }
          ],
          payment_preferences: {
            auto_bill_outstanding: true,
            setup_fee_failure_action: 'CONTINUE',
            payment_failure_threshold: 3
          }
        },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      Logger.info(\PayPal subscription plan created: \\);
      return planResponse.data;
    } catch (error: any) {
      Logger.error('Failed to create PayPal subscription plan', error.response?.data || error);
      throw error;
    }
  }

  async createSubscription(planId: string, tenantData: any) {
    try {
      const token = await this.getAccessToken();

      const response = await axios.post(
        \\/v1/billing/subscriptions\,
        {
          plan_id: planId,
          subscriber: {
            name: {
              given_name: tenantData.firstName || 'Admin',
              surname: tenantData.lastName || 'User'
            },
            email_address: tenantData.email
          },
          application_context: {
            brand_name: 'SkillSwap Live',
            locale: 'en-US',
            shipping_preference: 'NO_SHIPPING',
            user_action: 'SUBSCRIBE_NOW',
            payment_method: {
              payer_selected: 'PAYPAL',
              payee_preferred: 'IMMEDIATE_PAYMENT_REQUIRED'
            },
            return_url: \\/payment/success\,
            cancel_url: \\/payment/cancel\
          }
        },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      Logger.info(\PayPal subscription created: \\);
      return response.data;
    } catch (error: any) {
      Logger.error('Failed to create PayPal subscription', error.response?.data || error);
      throw error;
    }
  }

  async capturePayment(orderId: string) {
    try {
      const token = await this.getAccessToken();

      const response = await axios.post(
        \\/v2/checkout/orders/\/capture\,
        {},
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      Logger.info(\PayPal payment captured: \\);
      return response.data;
    } catch (error: any) {
      Logger.error('Failed to capture PayPal payment', error.response?.data || error);
      throw error;
    }
  }

  async getSubscription(subscriptionId: string) {
    try {
      const token = await this.getAccessToken();

      const response = await axios.get(
        \\/v1/billing/subscriptions/\\,
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data;
    } catch (error: any) {
      Logger.error('Failed to get PayPal subscription', error.response?.data || error);
      throw error;
    }
  }

  async cancelSubscription(subscriptionId: string, reason: string) {
    try {
      const token = await this.getAccessToken();

      await axios.post(
        \\/v1/billing/subscriptions/\/cancel\,
        { reason },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      Logger.info(\PayPal subscription cancelled: \\);
      return { success: true };
    } catch (error: any) {
      Logger.error('Failed to cancel PayPal subscription', error.response?.data || error);
      throw error;
    }
  }

  async createOrder(amount: number, currency = 'USD') {
    try {
      const token = await this.getAccessToken();

      const response = await axios.post(
        \\/v2/checkout/orders\,
        {
          intent: 'CAPTURE',
          purchase_units: [{
            amount: {
              currency_code: currency,
              value: amount.toFixed(2)
            }
          }],
          application_context: {
            return_url: \\/payment/success\,
            cancel_url: \\/payment/cancel\
          }
        },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      Logger.info(\PayPal order created: \\);
      return response.data;
    } catch (error: any) {
      Logger.error('Failed to create PayPal order', error.response?.data || error);
      throw error;
    }
  }

  async verifyWebhook(headers: any, body: any): Promise<boolean> {
    try {
      const token = await this.getAccessToken();
      const webhookId = process.env.PAYPAL_WEBHOOK_ID;

      const response = await axios.post(
        \\/v1/notifications/verify-webhook-signature\,
        {
          transmission_id: headers['paypal-transmission-id'],
          transmission_time: headers['paypal-transmission-time'],
          cert_url: headers['paypal-cert-url'],
          auth_algo: headers['paypal-auth-algo'],
          transmission_sig: headers['paypal-transmission-sig'],
          webhook_id: webhookId,
          webhook_event: body
        },
        {
          headers: {
            'Authorization': \Bearer \\,
            'Content-Type': 'application/json'
          }
        }
      );

      return response.data.verification_status === 'SUCCESS';
    } catch (error) {
      Logger.error('Webhook verification failed', error);
      return false;
    }
  }
}
