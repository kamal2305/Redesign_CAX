import nodemailer from 'nodemailer';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  inquiryType: string;
  message: string;
}

/**
 * Escape HTML special characters to prevent XSS
 */
const escapeHtml = (unsafe: string): string => {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

// Create reusable transporter
const createTransporter = () => {
  const emailService = process.env.EMAIL_SERVICE || 'gmail';
  const emailUser = process.env.EMAIL_USER;
  const emailPassword = process.env.EMAIL_PASSWORD;

  if (!emailUser || !emailPassword) {
    console.warn('Email credentials not configured. Email notifications will be disabled.');
    return null;
  }

  return nodemailer.createTransport({
    service: emailService,
    auth: {
      user: emailUser,
      pass: emailPassword,
    },
    // For other email services (SMTP)
    ...(emailService !== 'gmail' && {
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
    }),
  });
};

const transporter = createTransporter();

/**
 * Send email notification when a contact form is submitted
 */
export const sendContactNotification = async (contactData: ContactFormData): Promise<boolean> => {
  if (!transporter) {
    console.log('Email transporter not available. Skipping email notification.');
    return false;
  }

  const adminEmail = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;
  
  if (!adminEmail) {
    console.warn('Admin email not configured. Skipping email notification.');
    return false;
  }

  try {
    const mailOptions = {
      from: `"CreateX Architects Contact Form" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `New Contact Form Submission: ${contactData.inquiryType}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1a1a1a; color: #fff; padding: 20px; text-align: center; }
            .content { background-color: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
            .field { margin-bottom: 20px; }
            .label { font-weight: bold; color: #555; margin-bottom: 5px; }
            .value { color: #333; padding: 10px; background-color: #fff; border-left: 3px solid #1a1a1a; }
            .message-box { padding: 15px; background-color: #fff; border-left: 3px solid #1a1a1a; white-space: pre-wrap; }
            .footer { text-align: center; margin-top: 20px; color: #777; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Contact Form Submission</h1>
            </div>
            <div class="content">
              <div class="field">
                <div class="label">Name:</div>
                <div class="value">${escapeHtml(contactData.firstName)} ${escapeHtml(contactData.lastName)}</div>
              </div>
              <div class="field">
                <div class="label">Email:</div>
                <div class="value">${escapeHtml(contactData.email)}</div>
              </div>
              <div class="field">
                <div class="label">Inquiry Type:</div>
                <div class="value">${escapeHtml(contactData.inquiryType)}</div>
              </div>
              <div class="field">
                <div class="label">Message:</div>
                <div class="message-box">${escapeHtml(contactData.message)}</div>
              </div>
            </div>
            <div class="footer">
              <p>This email was sent from the CreateX Architects contact form.</p>
              <p>Submitted at: ${new Date().toLocaleString()}</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
New Contact Form Submission

Name: ${contactData.firstName} ${contactData.lastName}
Email: ${contactData.email}
Inquiry Type: ${contactData.inquiryType}

Message:
${contactData.message}

---
Submitted at: ${new Date().toLocaleString()}
      `.trim(),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Contact notification email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending contact notification email:', error);
    return false;
  }
};

/**
 * Send auto-reply confirmation email to the user
 */
export const sendAutoReply = async (contactData: ContactFormData): Promise<boolean> => {
  if (!transporter) {
    return false;
  }

  try {
    const mailOptions = {
      from: `"CreateX Architects" <${process.env.EMAIL_USER}>`,
      to: contactData.email,
      subject: 'Thank you for contacting CreateX Architects',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background-color: #1a1a1a; color: #fff; padding: 20px; text-align: center; }
            .content { background-color: #f9f9f9; padding: 30px; border: 1px solid #ddd; }
            .footer { text-align: center; margin-top: 20px; color: #777; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Thank You for Contacting Us</h1>
            </div>
            <div class="content">
              <p>Dear ${escapeHtml(contactData.firstName)} ${escapeHtml(contactData.lastName)},</p>
              <p>Thank you for reaching out to CreateX Architects. We have received your ${escapeHtml(contactData.inquiryType.toLowerCase())} and will get back to you as soon as possible.</p>
              <p>Our team typically responds within 24-48 hours during business days.</p>
              <p>Best regards,<br/>The CreateX Architects Team</p>
            </div>
            <div class="footer">
              <p>This is an automated confirmation email. Please do not reply to this message.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Thank You for Contacting CreateX Architects

Dear ${contactData.firstName} ${contactData.lastName},

Thank you for reaching out to CreateX Architects. We have received your ${contactData.inquiryType.toLowerCase()} and will get back to you as soon as possible.

Our team typically responds within 24-48 hours during business days.

Best regards,
The CreateX Architects Team

---
This is an automated confirmation email. Please do not reply to this message.
      `.trim(),
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Auto-reply email sent:', info.messageId);
    return true;
  } catch (error) {
    console.error('Error sending auto-reply email:', error);
    return false;
  }
};

