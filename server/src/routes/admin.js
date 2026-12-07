import { Router } from 'express';
import mongoose from 'mongoose';
import { Message } from '../models/Message.js';
import { requireAdminToken } from '../middleware/adminAuth.js';

const router = Router();

router.use(requireAdminToken);

router.get('/', async (req, res, next) => {
  try {
    const { status } = req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));

    const filter = {};
    if (status === 'unread' || status === 'read') {
      filter.status = status;
    }

    const [items, total] = await Promise.all([
      Message.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select('-__v')
        .lean(),
      Message.countDocuments(filter),
    ]);

    return res.status(200).json({
      ok: true,
      data: items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.patch('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ ok: false, message: 'Invalid message ID.' });
    }

    const { status } = req.body || {};
    if (status !== 'read' && status !== 'unread') {
      return res
        .status(400)
        .json({ ok: false, message: 'Status must be "read" or "unread".' });
    }

    const updated = await Message.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    )
      .select('-__v')
      .lean();

    if (!updated) {
      return res.status(404).json({ ok: false, message: 'Message not found.' });
    }

    return res.status(200).json({ ok: true, data: updated });
  } catch (err) {
    return next(err);
  }
});

export default router;
