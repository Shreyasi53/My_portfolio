const API_BASE = (import.meta.env.VITE_API_URL || '')
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

export async function sendContactMessage(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 60_000);

  let response;
  try {
    response = await fetch(`${API_BASE}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw new Error('Request timed out. Please try again or email me directly.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.ok === false) {
    const error = new Error(
      data.message || 'Unable to send message right now. Please try emailing directly.'
    );
    if (data.errors) {
      error.fieldErrors = data.errors;
    }
    throw error;
  }

  return data;
}
