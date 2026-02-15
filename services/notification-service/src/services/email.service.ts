import nodemailer from 'nodemailer';
import { Logger } from '@skillswap/common';

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    // Configure email transporter
    if (process.env.EMAIL_SERVICE === 'sendgrid') {
      this.transporter = nodemailer.createTransport({
        host: 'smtp.sendgrid.net',
        port: 587,
        auth: {
          user: 'apikey',
          pass: process.env.EMAIL_API_KEY || ''
        }
      });
    } else {
      // Default to SMTP
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.SMTP_USER || '',
          pass: process.env.SMTP_PASSWORD || ''
        }
      });
    }
  }

  async sendEmail(options: {
    to: string;
    subject: string;
    html: string;
    text?: string;
  }) {
    try {
      const info = await this.transporter.sendMail({
        from: \"\" <\>\,
        to: options.to,
        subject: options.subject,
        html: options.html,
        text: options.text
      });

      Logger.info(\Email sent to \: \\);
      return { success: true, messageId: info.messageId };
    } catch (error) {
      Logger.error('Failed to send email', error);
      throw error;
    }
  }

  async sendWelcomeEmail(to: string, firstName: string, tenantName: string) {
    const html = \
      <h1>Welcome to \ on SkillSwap Live!</h1>
      <p>Hi \,</p>
      <p>Your account has been created successfully. You can now:</p>
      <ul>
        <li>Browse available experts</li>
        <li>Schedule consultation sessions</li>
        <li>Share your expertise with colleagues</li>
      </ul>
      <p>Get started today!</p>
      <p>Best regards,<br/>The SkillSwap Team</p>
    \;

    return this.sendEmail({
      to,
      subject: \Welcome to \!\,
      html,
      text: \Welcome to \ on SkillSwap Live!\
    });
  }

  async sendSessionInvitation(to: string, expertName: string, topic: string, scheduledAt: Date) {
    const html = \
      <h2>You have a new consultation session!</h2>
      <p>Expert: <strong>\</strong></p>
      <p>Topic: <strong>\</strong></p>
      <p>Scheduled: <strong>\</strong></p>
      <p>Please be ready at the scheduled time.</p>
      <p><a href="\/sessions">View Session Details</a></p>
    \;

    return this.sendEmail({
      to,
      subject: \New Session: \\,
      html
    });
  }

  async sendSessionReminder(to: string, topic: string, startsIn: number) {
    const html = \
      <h2>Session Starting Soon!</h2>
      <p>Your session "<strong>\</strong>" starts in \ minutes.</p>
      <p><a href="\/sessions">Join Now</a></p>
    \;

    return this.sendEmail({
      to,
      subject: \Session Reminder: \\,
      html
    });
  }

  async sendPaymentReceipt(to: string, amount: number, invoiceId: string) {
    const html = \
      <h2>Payment Receipt</h2>
      <p>Thank you for your payment!</p>
      <p>Amount: <strong>\$\</strong></p>
      <p>Invoice ID: <strong>\</strong></p>
      <p><a href="\/invoices/\">View Invoice</a></p>
    \;

    return this.sendEmail({
      to,
      subject: 'Payment Receipt',
      html
    });
  }

  async sendPasswordResetEmail(to: string, resetToken: string) {
    const resetUrl = \\/reset-password?token=\\;
    
    const html = \
      <h2>Password Reset Request</h2>
      <p>Click the link below to reset your password:</p>
      <p><a href="\">Reset Password</a></p>
      <p>This link will expire in 1 hour.</p>
      <p>If you didn't request this, please ignore this email.</p>
    \;

    return this.sendEmail({
      to,
      subject: 'Password Reset Request',
      html
    });
  }
}
