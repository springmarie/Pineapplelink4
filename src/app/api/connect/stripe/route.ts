import { NextResponse } from "next/server";
import Stripe from "stripe";
import { currentUser } from "@/lib/session";
import { db } from "@/lib/db";

export async function POST() {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: "Stripe is not configured." }, { status: 503 });
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    let accountId = user.stripeAccountId;
    if (!accountId) {
      const account = await stripe.accounts.create({
        type: "express",
        country: "US",
        email: user.email,
        capabilities: { card_payments: { requested: true }, transfers: { requested: true } },
        metadata: { pineapplelinkUserId: user.id }
      });
      accountId = account.id;
      await db.user.update({ where: { id: user.id }, data: { stripeAccountId: accountId } });
    }
    const link = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payouts?refresh=1`,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/payouts?connected=1`,
      type: "account_onboarding"
    });
    return NextResponse.json({ url: link.url });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Unable to start Stripe onboarding." }, { status: 400 });
  }
}
