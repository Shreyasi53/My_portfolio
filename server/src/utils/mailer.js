import nodemailer from 'nodemailer';

export async function sendContactNotification({ name, email, subject, message }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    console.warn('SMTP credentials not configured; skipping email notification.');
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

  const mailSubject = subject
    ? `[Portfolio] ${subject} — from ${name}`
    : `[Portfolio] New message from ${name}`;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${SMTP_USER}>`,
    to: MAIL_TO,
    replyTo: email,
    subject: mailSubject,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '(none)'}\n\n${message}`,
  });
}
