// Verifies a paid Stripe Checkout session, then streams the ebook PDF.
// Env: STRIPE_SECRET_KEY

const fs = require('fs');
const path = require('path');
const Stripe = require('stripe');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return res.status(500).json({ error: 'Stripe non configurato.' });
  }

  const sessionId = req.query.session_id;
  if (!sessionId || typeof sessionId !== 'string') {
    return res.status(400).json({ error: 'session_id mancante.' });
  }

  try {
    const stripe = new Stripe(key);
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== 'paid') {
      return res.status(402).json({ error: 'Pagamento non completato.' });
    }
    if (session.metadata?.product !== 'ebook-ai-sul-lavoro-vero') {
      return res.status(403).json({ error: 'Sessione non valida per questo prodotto.' });
    }

    const pdfPath = path.join(process.cwd(), 'ebook', 'ai-sul-lavoro-vero.pdf');
    if (!fs.existsSync(pdfPath)) {
      return res.status(404).json({ error: 'File ebook non trovato.' });
    }

    const pdf = fs.readFileSync(pdfPath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="Arca-AI-sul-lavoro-vero.pdf"'
    );
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).send(pdf);
  } catch (err) {
    console.error('Stripe download error:', err);
    return res.status(500).json({ error: 'Download non disponibile.' });
  }
};
