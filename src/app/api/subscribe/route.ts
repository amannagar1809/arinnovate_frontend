import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function isValidEmail(email: string): boolean {
  return /\S+@\S+\.\S+/.test(email);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(request: NextRequest) {
  try {
    const { email: rawEmail } = await request.json();
    const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER || process.env.APP_USERNAME;
    const pass = process.env.SMTP_PASS || process.env.APP_PASSWORD;
    const from = process.env.SMTP_FROM || process.env.APP_USERNAME;
    const to = process.env.SMTP_TO || process.env.APP_TO || user;
    const appName = process.env.APP_NAME || 'Arinnovate Technologies';

    if (!host || !user || !pass || !from || !to) {
      console.error('SMTP configuration is incomplete');
      return NextResponse.json(
        { error: 'Email service is not configured.' },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const fromAddress = from.includes('<')
      ? from
      : `"${appName}" <${from}>`;

    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      replyTo: email,
      subject: `Newsletter Subscription: ${email}`,
      text: `New newsletter subscription:\n\nEmail: ${email}`,
      html: `<h2>New Newsletter Subscription</h2><p><strong>Email:</strong> ${escapeHtml(email)}</p>`,
    });

    console.log('Subscription email sent:', {
      messageId: info.messageId,
      to,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Subscription email error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe. Please try again later.' },
      { status: 500 }
    );
  }
}
