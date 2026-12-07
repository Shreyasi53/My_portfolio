import { Router } from 'express';
import { Message } from '../models/Message.js';
import { contactLimiter } from '../middleware/rateLimiters.js';
import { validateContactPayload } from '../utils/sanitize.js';
import { hashIp } from '../utils/hashIp.js';
import { sendContactNotification } from '../utils/mailer.js';

const router = Router();

router.post('/', contactLimiter, async (req, res, next) => {
  try {
    // Hidden honeypot: silently accept and discard bot submissions
    if (typeof req.body?.website === 'string' && req.body.website.trim().length > 0) {
      return res.status(200).json({ ok: true });
    }

    const { valid, errors, data } = validateContactPayload(req.body);
    if (!valid) {
      return res.status(400).json({ ok: false, errors });
    }

    await Message.create({
      ...data,
      ipHash: hashIp(req.ip),
      userAgent: (req.get('user-agent') || '').slice(0, 300),
    });

    // Non-blocking email notification; failure must not fail the saved submission
    try {
      await sendContactNotification(data);
    } catch (mailErr) {
      console.error('Failed to send contact email notification:', mailErr.message);
    }

    return res.status(201).json({
      ok: true,
      message: "Got it. I'll reply within a couple of days.",
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
