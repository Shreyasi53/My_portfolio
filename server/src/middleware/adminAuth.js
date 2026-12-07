import crypto from 'node:crypto';

function sha256(value) {
  return crypto.createHash('sha256').update(String(value)).digest();
}

export function requireAdminToken(req, res, next) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) {
    return res.status(503).json({ ok: false, message: 'Admin access is not configured.' });
  }

  const provided = req.get('x-admin-token') || '';
  const isMatch = crypto.timingSafeEqual(sha256(provided), sha256(expected));

  if (!isMatch) {
    return res.status(401).json({ ok: false, message: 'Unauthorized.' });
  }

  return next();
}
