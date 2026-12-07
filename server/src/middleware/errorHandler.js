export function notFoundHandler(req, res) {
  res.status(404).json({ ok: false, message: 'Route not found.' });
}

export function errorHandler(err, req, res, _next) {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, message: 'Payload too large.' });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ ok: false, message: 'Malformed JSON body.' });
  }

  const status = err.statusCode || err.status || 500;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    console.error(err);
  } else {
    console.error(err.message);
  }

  return res.status(status).json({
    ok: false,
    message: status >= 500 && isProd ? 'Internal server error.' : err.message || 'Server error.',
  });
}
