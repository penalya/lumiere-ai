import Stripe from 'stripe';
import { NextResponse } from 'next/server';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const PRICE_MAP = {
  starter: { priceId: process.env.STRIPE_PRICE_STARTER, credits: 20 },
  pro: { priceId: process.env.STRIPE_PRICE_PRO, credits: 100 },
  studio: { priceId: process.env.STRIPE_PRICE_STUDIO, credits: 300 }
};

export async function POST(req) {
  try {
    const { packageId, userId } = await req.json();
    const pkg = PRICE_MAP[packageId];

    if (!pkg || !pkg.priceId) {
      return NextResponse.json(
        { error: 'Invalid package or missing Stripe Price ID.' },
        { status: 400 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [{ price: pkg.priceId, quantity: 1 }],
      metadata: {
        userId: userId || 'guest',
        credits: String(pkg.credits)
      },
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}?payment=success`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}?payment=cancelled`
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
