import * as brevo from '@getbrevo/brevo';
import { Logger } from '@skillswap/common';

export class BrevoEmailService {
  private apiInstance: any;
  private fromEmail: string;

  constructor() {
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      Logger.warn('BREVO_API_KEY not set - fallback email service disabled');
      return;
    }

    this.apiInstance = new brevo.TransactionalEmailsApi();
    this.apiInstance.setApiKey(brevo.TransactionalEmailsApiApiKeys.apiKey, apiKey);
    this.fromEmail = process.env.EMAIL_FROM || 'noreply@skillswap.live';
  }

  async sendEmail(to: string, subject: string, htmlContent: string) {
    try {
      const sendSmtpEmail = new brevo.SendSmtpEmail();
      sendSmtpEmail.sender = { email: this.fromEmail, name: 'SkillSwap Live' };
      sendSmtpEmail.to = [{ email: to }];
      sendSmtpEmail.subject = subject;
      sendSmtpEmail.htmlContent = htmlContent;

      const result = await this.apiInstance.sendTransacEmail(sendSmtpEmail);
      Logger.info(\Email sent via Brevo to \\);
      return { success: true, data: result };
    } catch (error) {
      Logger.error('Error sending email via Brevo:', error);
      return { success: false, error };
    }
  }
}
