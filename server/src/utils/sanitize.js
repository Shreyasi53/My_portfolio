const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Remove ASCII control chars except newline (\n) and tab (\t)
export function stripControlChars(str, allowNewlines = false) {
  if (typeof str !== 'string') return '';
  const pattern = allowNewlines
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
    : /[\u0000-\u001F\u007F]/g;
  return str.replace(pattern, '').trim();
}

export function validateContactPayload(body = {}) {
  const name = stripControlChars(body.name);
  const email = stripControlChars(body.email).toLowerCase();
  const subject = stripControlChars(body.subject);
  const message = stripControlChars(body.message, true);

  const errors = {};

  if (name.length < 2 || name.length > 80) {
    errors.name = 'Name must be between 2 and 80 characters.';
  }

  if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = 'Please provide a valid email address.';
  }

  if (subject.length > 120) {
    errors.subject = 'Subject must be 120 characters or fewer.';
  }

  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Message must be between 10 and 3000 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, subject, message },
  };
}
