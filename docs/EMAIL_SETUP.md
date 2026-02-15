# 📧 Email Service Setup Guide

## ✅ What's Implemented

**Dual-Provider Architecture with Automatic Fallback:**
- ✅ **Resend** (Primary) - 100 emails/day FREE
- ✅ **Brevo** (Fallback) - 300 emails/day FREE
- ✅ **Total**: 400 emails/day = **12,000 emails/month FREE**

**Email Templates:**
- ✅ Welcome Email (Beautiful HTML with branding)
- ✅ Session Confirmation
- ✅ Payment Receipt
- ✅ Password Reset

---

## 🚀 Quick Setup (5 minutes)

### **Step 1: Get Resend API Key (2 minutes)**

1. Go to: **https://resend.com**
2. Sign up (free account)
3. Verify your email
4. Go to **API Keys** section
5. Click **Create API Key**
6. Copy the key (starts with e_)

### **Step 2: Get Brevo API Key (2 minutes) - Optional but Recommended**

1. Go to: **https://app.brevo.com**
2. Sign up (free account)
3. Go to **Settings → API Keys**
4. Click **Generate a new API Key**
5. Copy the key (starts with xkeysib-)

### **Step 3: Configure Environment Variables (1 minute)**

Add to your .env file:

\\\ash
# Email Configuration
EMAIL_PROVIDER=resend
EMAIL_FROM=noreply@yourdomain.com

# Resend (Primary)
RESEND_API_KEY=re_your_actual_api_key_here

# Brevo (Fallback - Optional)
BREVO_API_KEY=xkeysib_your_actual_api_key_here
\\\

---

## 🧪 Testing Email Service

### **Test in Code:**

\\\	ypescript
import { emailService } from './services/email.service';

// Send welcome email
await emailService.sendWelcomeEmail(
  'user@example.com',
  'John Doe',
  'Acme Corp'
);

// Send session confirmation
await emailService.sendSessionConfirmation('user@example.com', {
  expertName: 'Jane Smith',
  sessionTime: '2024-02-15 14:00 UTC',
  duration: 30,
  topic: 'JavaScript Debugging'
});

// Send payment receipt
await emailService.sendPaymentReceipt('user@example.com', {
  amount: 150.00,
  currency: 'USD',
  transactionId: 'txn_123456',
  date: '2024-02-15',
  description: '30-minute consultation'
});

// Send password reset
await emailService.sendPasswordReset(
  'user@example.com',
  'https://skillswap.live/reset?token=abc123',
  'John Doe'
);
\\\

### **Test via API:**

\\\ash
# Send test email
curl -X POST http://localhost:3005/api/notifications/email/test \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "your-email@example.com",
    "type": "welcome",
    "data": {
      "userName": "Test User",
      "tenantName": "Test Company"
    }
  }'
\\\

---

## 📊 Free Tier Limits

| Provider | Daily Limit | Monthly Limit | Cost After Free |
|----------|-------------|---------------|-----------------|
| **Resend** | 100 emails | 3,000 emails | \/50k emails |
| **Brevo** | 300 emails | 9,000 emails | \/20k emails |
| **Combined** | **400 emails** | **12,000 emails** | Scale as needed |

---

## 🎨 Email Templates Preview

### **Welcome Email:**
- Modern gradient header
- Clear call-to-action button
- Feature highlights
- Professional footer

### **Session Confirmation:**
- Green success theme
- Session details box
- Join button
- Reminder note

### **Payment Receipt:**
- Blue professional theme
- Transaction details
- Large amount display
- Record keeping note

### **Password Reset:**
- Red security theme
- Reset button
- Security warning
- Expiration notice

---

## 🔄 Fallback Logic

\\\
1. Try Resend (Primary)
   ├─ Success → Email sent
   └─ Failure → Try Brevo (Fallback)
       ├─ Success → Email sent
       └─ Failure → Log error
\\\

---

## 📈 Scaling Strategy

### **Launch (0-100 users):**
- Free tier is enough
- ~50 emails/day
- \/month

### **Growth (100-500 users):**
- Still on free tier
- ~200 emails/day
- \/month

### **Scaling (500-2000 users):**
- Upgrade Resend to \/month
- 50,000 emails/month
- Professional tier

### **Enterprise (2000+ users):**
- Resend \/month (1M emails)
- Or AWS SES (\.10 per 1,000)
- Custom domain & dedicated IP

---

## 🔧 Advanced Configuration

### **Custom Domain (Recommended for Production):**

1. **Add DNS Records:**
   \\\
   Type: TXT
   Name: @
   Value: (provided by Resend/Brevo)
   \\\

2. **Verify Domain:**
   - Improves deliverability
   - Avoids spam folder
   - Professional sender address

### **Email Analytics:**
- Track open rates
- Monitor click rates
- View delivery status
- A/B test templates

### **Rate Limiting:**
\\\	ypescript
// Prevent exceeding free tier
const MAX_EMAILS_PER_DAY = 100; // Resend limit
const emailsToday = await redis.get('emails:count:today');

if (emailsToday >= MAX_EMAILS_PER_DAY) {
  // Switch to Brevo or queue for tomorrow
}
\\\

---

## 🎯 Best Practices

1. **Always use fallback** - Don't rely on single provider
2. **Verify domain** - Better deliverability
3. **Test templates** - Send to yourself first
4. **Monitor usage** - Track against free tier limits
5. **Queue emails** - Use RabbitMQ for async sending
6. **Handle bounces** - Remove invalid addresses
7. **A/B testing** - Optimize open rates

---

## 🚨 Troubleshooting

### **"Email not received"**
- Check spam folder
- Verify API key is correct
- Check sender domain is verified
- Review Resend/Brevo dashboard logs

### **"API key invalid"**
- Regenerate API key
- Update .env file
- Restart service

### **"Rate limit exceeded"**
- Switch to Brevo fallback
- Upgrade to paid plan
- Implement queuing system

### **"Emails going to spam"**
- Verify domain
- Add SPF/DKIM records
- Warm up sender reputation
- Avoid spam trigger words

---

## 📚 Resources

- **Resend Docs**: https://resend.com/docs
- **Brevo Docs**: https://developers.brevo.com
- **Email Best Practices**: https://resend.com/docs/best-practices
- **HTML Email Guide**: https://www.caniemail.com/

---

## 💡 Pro Tips

1. **Start with Resend** - Best developer experience
2. **Keep Brevo as backup** - Reliability matters
3. **Use templates** - Consistent branding
4. **Track metrics** - Measure engagement
5. **Personalize** - Higher open rates
6. **Mobile-first** - 70% of emails opened on mobile

