import { Resend } from 'resend';
import { Logger } from '@skillswap/common';

export class ResendEmailService {
  private resend: Resend;
  private fromEmail: string;

  constructor() {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      Logger.warn('RESEND_API_KEY not set - email service disabled');
    }
    this.resend = new Resend(apiKey);
    this.fromEmail = process.env.EMAIL_FROM || 'noreply@skillswap.live';
  }

  async sendWelcomeEmail(to: string, userName: string, tenantName: string) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: this.fromEmail,
        to: [to],
        subject: \Welcome to \ on SkillSwap Live!\,
        html: this.getWelcomeEmailTemplate(userName, tenantName)
      });

      if (error) {
        Logger.error('Error sending welcome email:', error);
        return { success: false, error };
      }

      Logger.info(\Welcome email sent to \\);
      return { success: true, data };
    } catch (error) {
      Logger.error('Exception sending welcome email:', error);
      return { success: false, error };
    }
  }

  async sendSessionConfirmation(
    to: string,
    sessionDetails: {
      expertName: string;
      sessionTime: string;
      duration: number;
      topic: string;
    }
  ) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: this.fromEmail,
        to: [to],
        subject: 'Session Confirmed - SkillSwap Live',
        html: this.getSessionConfirmationTemplate(sessionDetails)
      });

      if (error) {
        Logger.error('Error sending session confirmation:', error);
        return { success: false, error };
      }

      Logger.info(\Session confirmation sent to \\);
      return { success: true, data };
    } catch (error) {
      Logger.error('Exception sending session confirmation:', error);
      return { success: false, error };
    }
  }

  async sendPaymentReceipt(
    to: string,
    receiptDetails: {
      amount: number;
      currency: string;
      transactionId: string;
      date: string;
      description: string;
    }
  ) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: this.fromEmail,
        to: [to],
        subject: 'Payment Receipt - SkillSwap Live',
        html: this.getPaymentReceiptTemplate(receiptDetails)
      });

      if (error) {
        Logger.error('Error sending payment receipt:', error);
        return { success: false, error };
      }

      Logger.info(\Payment receipt sent to \\);
      return { success: true, data };
    } catch (error) {
      Logger.error('Exception sending payment receipt:', error);
      return { success: false, error };
    }
  }

  async sendPasswordReset(to: string, resetLink: string, userName: string) {
    try {
      const { data, error } = await this.resend.emails.send({
        from: this.fromEmail,
        to: [to],
        subject: 'Password Reset Request - SkillSwap Live',
        html: this.getPasswordResetTemplate(userName, resetLink)
      });

      if (error) {
        Logger.error('Error sending password reset:', error);
        return { success: false, error };
      }

      Logger.info(\Password reset sent to \\);
      return { success: true, data };
    } catch (error) {
      Logger.error('Exception sending password reset:', error);
      return { success: false, error };
    }
  }

  // Email Templates
  private getWelcomeEmailTemplate(userName: string, tenantName: string): string {
    return \
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; padding: 12px 30px; background: #667eea; color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 30px; color: #777; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to SkillSwap Live! 🎉</h1>
          </div>
          <div class="content">
            <p>Hi <strong>\</strong>,</p>
            <p>Welcome to <strong>\</strong>! We're excited to have you on board.</p>
            <p>SkillSwap Live connects you with experts for real-time consultations. Whether you're looking for quick advice or in-depth sessions, we've got you covered.</p>
            <p><strong>What you can do:</strong></p>
            <ul>
              <li>Browse available experts in your field</li>
              <li>Book instant or scheduled sessions</li>
              <li>Connect via video, audio, or chat</li>
              <li>Rate and review your experiences</li>
            </ul>
            <a href="https://skillswap.live/dashboard" class="button">Go to Dashboard</a>
            <p>If you have any questions, our support team is here to help!</p>
            <p>Best regards,<br>The SkillSwap Live Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2024 SkillSwap Live. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    \;
  }

  private getSessionConfirmationTemplate(details: any): string {
    return \
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #10b981; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; }
          .details { background: white; padding: 20px; border-left: 4px solid #10b981; margin: 20px 0; }
          .button { display: inline-block; padding: 12px 30px; background: #10b981; color: white; text-decoration: none; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Session Confirmed!</h1>
          </div>
          <div class="content">
            <p>Great news! Your session has been confirmed.</p>
            <div class="details">
              <p><strong>Expert:</strong> \</p>
              <p><strong>Time:</strong> \</p>
              <p><strong>Duration:</strong> \ minutes</p>
              <p><strong>Topic:</strong> \</p>
            </div>
            <a href="https://skillswap.live/sessions" class="button">Join Session</a>
            <p>We'll send you a reminder 15 minutes before your session starts.</p>
          </div>
        </div>
      </body>
      </html>
    \;
  }

  private getPaymentReceiptTemplate(details: any): string {
    return \
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #3b82f6; color: white; padding: 30px; text-align: center; }
          .receipt { background: white; padding: 30px; border: 1px solid #e5e7eb; }
          .amount { font-size: 36px; color: #3b82f6; font-weight: bold; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>💳 Payment Receipt</h1>
          </div>
          <div class="receipt">
            <p><strong>Transaction ID:</strong> \</p>
            <p><strong>Date:</strong> \</p>
            <p><strong>Description:</strong> \</p>
            <p class="amount">\ \</p>
            <p><em>This receipt is for your records.</em></p>
          </div>
        </div>
      </body>
      </html>
    \;
  }

  private getPasswordResetTemplate(userName: string, resetLink: string): string {
    return \
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #ef4444; color: white; padding: 30px; text-align: center; }
          .content { background: #f9f9f9; padding: 30px; }
          .button { display: inline-block; padding: 12px 30px; background: #ef4444; color: white; text-decoration: none; border-radius: 5px; }
          .warning { background: #fef2f2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🔐 Password Reset Request</h1>
          </div>
          <div class="content">
            <p>Hi <strong>\</strong>,</p>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            <a href="\" class="button">Reset Password</a>
            <div class="warning">
              <strong>⚠️ Security Notice:</strong>
              <p>This link will expire in 1 hour. If you didn't request this reset, please ignore this email.</p>
            </div>
          </div>
        </div>
      </body>
      </html>
    \;
  }
}
