import { ResendEmailService } from './resend.service';
import { BrevoEmailService } from './brevo.service';
import { Logger } from '@skillswap/common';

export class EmailService {
  private resendService: ResendEmailService;
  private brevoService: BrevoEmailService;
  private primaryProvider: string;

  constructor() {
    this.resendService = new ResendEmailService();
    this.brevoService = new BrevoEmailService();
    this.primaryProvider = process.env.EMAIL_PROVIDER || 'resend';
    
    Logger.info(\Email service initialized with primary provider: \\);
  }

  async sendWelcomeEmail(to: string, userName: string, tenantName: string) {
    // Try Resend first
    const result = await this.resendService.sendWelcomeEmail(to, userName, tenantName);
    
    if (!result.success && this.brevoService) {
      Logger.warn('Resend failed, trying Brevo fallback');
      // Fallback to Brevo if Resend fails
      const template = this.getWelcomeEmailHtml(userName, tenantName);
      return await this.brevoService.sendEmail(
        to,
        \Welcome to \ on SkillSwap Live!\,
        template
      );
    }
    
    return result;
  }

  async sendSessionConfirmation(to: string, sessionDetails: any) {
    const result = await this.resendService.sendSessionConfirmation(to, sessionDetails);
    
    if (!result.success && this.brevoService) {
      Logger.warn('Resend failed, trying Brevo fallback');
      return await this.brevoService.sendEmail(
        to,
        'Session Confirmed - SkillSwap Live',
        this.getSessionConfirmationHtml(sessionDetails)
      );
    }
    
    return result;
  }

  async sendPaymentReceipt(to: string, receiptDetails: any) {
    const result = await this.resendService.sendPaymentReceipt(to, receiptDetails);
    
    if (!result.success && this.brevoService) {
      Logger.warn('Resend failed, trying Brevo fallback');
      return await this.brevoService.sendEmail(
        to,
        'Payment Receipt - SkillSwap Live',
        this.getPaymentReceiptHtml(receiptDetails)
      );
    }
    
    return result;
  }

  async sendPasswordReset(to: string, resetLink: string, userName: string) {
    const result = await this.resendService.sendPasswordReset(to, resetLink, userName);
    
    if (!result.success && this.brevoService) {
      Logger.warn('Resend failed, trying Brevo fallback');
      return await this.brevoService.sendEmail(
        to,
        'Password Reset Request - SkillSwap Live',
        this.getPasswordResetHtml(userName, resetLink)
      );
    }
    
    return result;
  }

  // Template methods for fallback
  private getWelcomeEmailHtml(userName: string, tenantName: string): string {
    return \<h1>Welcome \ to \!</h1>\;
  }

  private getSessionConfirmationHtml(details: any): string {
    return \<h1>Session Confirmed</h1><p>Expert: \</p>\;
  }

  private getPaymentReceiptHtml(details: any): string {
    return \<h1>Payment Receipt</h1><p>Amount: \ \</p>\;
  }

  private getPasswordResetHtml(userName: string, resetLink: string): string {
    return \<h1>Password Reset</h1><a href="\">Reset Password</a>\;
  }
}

// Export singleton instance
export const emailService = new EmailService();
