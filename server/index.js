import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const TO_EMAIL = process.env.TO_EMAIL || 'manviths41@gmail.com';
const GMAIL_USER = process.env.GMAIL_USER || TO_EMAIL;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD || '';

const allowedOrigins = process.env.ALLOWED_ORIGIN
  ? process.env.ALLOWED_ORIGIN.split(',').map((o) => o.trim())
  : ['http://localhost:5173', 'http://127.0.0.1:5173', 'https://manvithshetty.pages.dev'];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
  })
);
app.use(express.json({ limit: '64kb' }));

function createTransporter() {
  if (!GMAIL_APP_PASSWORD) {
    throw new Error('GMAIL_APP_PASSWORD is not configured on the server.');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    configured: Boolean(GMAIL_APP_PASSWORD),
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message, subject, _honey } = req.body ?? {};

  // Honeypot trap for bots
  if (_honey) {
    return res.json({ success: true, message: 'Message received.' });
  }

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please fill in your name, email, and message.',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid email address.',
    });
  }

  try {
    const transporter = createTransporter();

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const mailSubject =
      typeof subject === 'string' && subject.trim()
        ? subject.trim()
        : `Portfolio Enquiry from ${cleanName}`;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${GMAIL_USER}>`,
      to: TO_EMAIL,
      replyTo: `"${cleanName}" <${cleanEmail}>`,
      subject: mailSubject,
      text: `New portfolio message\n\nName: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #09090b; color: #fafafa; border-radius: 16px;">
          <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #a1a1aa; margin: 0 0 8px;">New Portfolio Message</p>
          <h2 style="margin: 0 0 20px; font-size: 20px; color: #ffffff;">${escapeHtml(mailSubject)}</h2>
          <div style="background: #18181b; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px; margin-bottom: 16px;">
            <p style="margin: 0 0 8px; font-size: 13px;"><strong style="color: #a1a1aa;">Name:</strong> ${escapeHtml(cleanName)}</p>
            <p style="margin: 0; font-size: 13px;"><strong style="color: #a1a1aa;">Email:</strong> <a href="mailto:${escapeHtml(cleanEmail)}" style="color: #34d399;">${escapeHtml(cleanEmail)}</a></p>
          </div>
          <div style="background: #18181b; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 16px;">
            <p style="margin: 0 0 8px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #a1a1aa;">Message</p>
            <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap; color: #e4e4e7;">${escapeHtml(cleanMessage)}</p>
          </div>
          <p style="margin: 16px 0 0; font-size: 11px; color: #71717a;">Hit Reply to respond directly to ${escapeHtml(cleanName)} (${escapeHtml(cleanEmail)}).</p>
        </div>
      `,
    });

    return res.json({
      success: true,
      message: 'Message sent successfully!',
    });
  } catch (err) {
    console.error('Nodemailer error:', err);
    return res.status(500).json({
      success: false,
      message:
        err instanceof Error && err.message.includes('GMAIL_APP_PASSWORD')
          ? 'Email server is missing GMAIL_APP_PASSWORD in server/.env.'
          : 'Failed to send email. Please try again or use "Open in Gmail".',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Contact mail server running at http://localhost:${PORT}`);
});
