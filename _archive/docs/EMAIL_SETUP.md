# Email Configuration Guide

This guide will help you set up email notifications for the Contact API.

## Quick Setup

### For Gmail Users

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password:**
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Navigate to Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Copy the 16-character password

3. **Add to `.env` file:**
   ```env
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_16_character_app_password
   ADMIN_EMAIL=admin@createxarchitects.com
   ```

### For Other Email Providers

#### Outlook/Hotmail
```env
EMAIL_SERVICE=hotmail
EMAIL_USER=your_email@outlook.com
EMAIL_PASSWORD=your_password
ADMIN_EMAIL=admin@createxarchitects.com
```

#### Custom SMTP Server
```env
EMAIL_SERVICE=custom
EMAIL_USER=your_email@example.com
EMAIL_PASSWORD=your_password
ADMIN_EMAIL=admin@createxarchitects.com
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
```

#### SendGrid
```env
EMAIL_SERVICE=custom
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
ADMIN_EMAIL=admin@createxarchitects.com
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_SECURE=false
```

#### Mailgun
```env
EMAIL_SERVICE=custom
EMAIL_USER=postmaster@your_domain.mailgun.org
EMAIL_PASSWORD=your_mailgun_password
ADMIN_EMAIL=admin@createxarchitects.com
SMTP_HOST=smtp.mailgun.org
SMTP_PORT=587
SMTP_SECURE=false
```

## Testing Email Configuration

After setting up your email configuration, test it by submitting a contact form. Check:

1. **Admin Notification:** You should receive an email at `ADMIN_EMAIL` with the contact form details
2. **Auto-Reply:** The user should receive a confirmation email at their submitted email address
3. **Server Logs:** Check console for any email-related errors

## Troubleshooting

### "Email credentials not configured"
- Make sure `EMAIL_USER` and `EMAIL_PASSWORD` are set in your `.env` file
- Restart the server after updating `.env`

### "Authentication failed"
- For Gmail: Make sure you're using an App Password, not your regular password
- Check that 2FA is enabled on your Gmail account
- Verify credentials are correct

### "Connection timeout"
- Check your SMTP host and port settings
- Verify firewall/network settings allow SMTP connections
- For corporate networks, you may need to use a proxy

### Emails not sending but no errors
- Check spam/junk folders
- Verify `ADMIN_EMAIL` is correct
- Check email service provider's sending limits

## Security Notes

- **Never commit `.env` file to version control**
- Use App Passwords instead of main account passwords when possible
- Consider using environment-specific email services for production
- For production, use dedicated email services (SendGrid, Mailgun, AWS SES) for better deliverability

