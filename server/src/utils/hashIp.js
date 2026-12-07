import crypto from 'node:crypto';

export function hashIp(ip) {
  const salt = process.env.IP_HASH_SALT || 'default-dev-salt';
  return crypto
    .createHash('sha256')
    .update(`${ip || 'unknown'}:${salt}`)
    .digest('hex');
}
