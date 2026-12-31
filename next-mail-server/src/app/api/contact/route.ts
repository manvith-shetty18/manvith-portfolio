import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { getCorsHeaders } from '@/lib/cors';

export const runtime = 'nodejs';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function OPTIONS(req: Request) {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(req.headers.get('origin')),
  });
}

export async function POST(req: Request) {
  const corsHeaders = getCorsHeaders(req.headers.get('origin'));

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid JSON payload.' },
      { status: 400, headers: corsHeaders }
    );
  }

  const { name, email, message, subject, _honey } = body;

  // Honeypot trap for bots
  if (_honey) {
    return NextResponse.json(
      { success: true, message: 'Message received.' },
      { headers: corsHeaders }
    );
  }

  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return NextResponse.json(
      { success: false, message: 'Please fill in your name, email, and message.' },
      { status: 400, headers: corsHeaders }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return NextResponse.json(
      { success: false, message: 'Please enter a valid email address.' },
      { status: 400, headers: corsHeaders }
    );
  }

  const toEmail = process.env.TO_EMAIL || 'manviths41@gmail.com';
  const gmailUser = process.env.GMAIL_USER || toEmail;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD || '';

  if (!gmailAppPassword) {
    return NextResponse.json(
      { success: false, message: 'GMAIL_APP_PASSWORD is not configured on the server.' },
      { status: 500, headers: corsHeaders }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    const mailSubject =
      typeof subject === 'string' && subject.trim()
        ? subject.trim()
        : `Portfolio Enquiry from ${cleanName}`;

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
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

    return NextResponse.json(
      { success: true, message: 'Message sent successfully!' },
      { headers: corsHeaders }
    );
  } catch (err) {
    console.error('Nodemailer error:', err);
    return NextResponse.json(
      { success: false, message: 'Failed to send email. Please try again.' },
      { status: 500, headers: corsHeaders }
    );
  }
}
