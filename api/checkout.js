# Stripe Checkout — creates a €30 payment for the ebook, then redirects to Stripe.
# Env: STRIPE_SECRET_KEY (required). Optional: STRIPE_SUCCESS_URL, STRIPE_CANCEL_URL.

const Stripe = require('stripe');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return res.status(500).json({
      error: 'Stripe non configurato. Imposta STRIPE_SECRET_KEY su Vercel.',
    });
  }

  const stripe = new Stripe(key);
  const proto = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  const origin = process.env.SITE_URL || `${proto}://${host}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      locale: 'it',
      customer_creation: 'if_required',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'eur',
            unit_amount: 3000,
            product_data: {
              name: 'AI sul lavoro vero — Ebook Arca',
              description:
                'Guida pratica per studi, agenzie e freelancers: dove l\'AI taglia ore, skill riutilizzabili, checklist in 7 giorni. PDF in download dopo il pagamento.',
            },
          },
        },
      ],
      success_url:
        process.env.STRIPE_SUCCESS_URL ||
        `${origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: process.env.STRIPE_CANCEL_URL || `${origin}/#offerta`,
      metadata: {
        product: 'ebook-ai-sul-lavoro-vero',
      },
    });

    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(303, session.url);
  } catch (err) {
    console.error('Stripe checkout error:', err);
    return res.status(500).json({ error: 'Impossibile avviare il pagamento.' });
  }
};
