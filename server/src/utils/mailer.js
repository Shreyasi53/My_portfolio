import nodemailer from 'nodemailer';

export async function sendContactNotification({ name, email, subject, message }) {
  const { RESEND_API_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;

  const mailSubject = subject
    ? `[Portfolio] ${subject} — from ${name}`
    : `[Portfolio] New message from ${name}`;

  const mailText = `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}`;

  // Prefer HTTPS email API (Resend) in production hosts like Render that block outbound SMTP ports
  if (RESEND_API_KEY && MAIL_TO) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [MAIL_TO],
        reply_to: email,
        subject: mailSubject,
        text: mailText,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      throw new Error(`Resend API error (${res.status}): ${errBody}`);
    }
    return;
  }

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.warn('Email credentials not configured; skipping email notification.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: MAIL_TO,
    replyTo: email,
    subject: mailSubject,
    text: mailText,
  });
}
