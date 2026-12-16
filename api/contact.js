const ALLOWED_AREAS = new Set([
  'Flats & property',
  'Land negotiations',
  'Alimony & maintenance',
  'Land disputes',
  'Corporate deals',
  'Bidding & auctions',
  'Salary & career',
  'Something else'
]);

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

module.exports = async function contactHandler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  const body = request.body && typeof request.body === 'object' ? request.body : {};
  // Quietly accept bot submissions without sending them.
  if (typeof body.website === 'string' && body.website.trim()) {
    return response.status(200).json({ ok: true });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const area = typeof body.area === 'string' ? body.area : '';
  const context = typeof body.context === 'string' ? body.context.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || name.length > 120 || !validEmail || email.length > 254 || !ALLOWED_AREAS.has(area) || context.length > 2000) {
    return response.status(400).json({ error: 'Please check the enquiry details and try again.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.LEADS_TO_EMAIL;
  const sender = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !recipient || !sender) {
    return response.status(503).json({ error: 'Enquiry delivery is not configured yet.' });
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeArea = escapeHtml(area);
  const safeContext = escapeHtml(context || 'No additional context provided.').replace(/\r?\n/g, '<br>');
  const emailPayload = {
    from: sender,
    to: [recipient],
    reply_to: email,
    subject: `New Negotiator enquiry: ${area}`,
    html: `<h2>New enquiry from The Negotiator website</h2><p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Service:</strong> ${safeArea}</p><p><strong>Context:</strong><br>${safeContext}</p>`
  };

  try {
    const mailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailPayload)
    });

    if (!mailResponse.ok) {
      return response.status(502).json({ error: 'Enquiry delivery failed. Please try again.' });
    }

    return response.status(200).json({ ok: true });
  } catch {
    return response.status(502).json({ error: 'Enquiry delivery failed. Please try again.' });
  }
};
