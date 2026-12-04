import Stripe from "stripe";
export type PaymentProvider="STRIPE"|"SQUARE";
export function paymentsEnabled(){return process.env.PAYMENTS_LIVE_ENABLED==="true";}
export async function createCheckout(input:{provider:PaymentProvider;amountCents:number;currency:string;title:string;paymentId:string;creatorSlug:string;linkSlug:string;stripeConnectedAccountId?:string;platformFeeBps?:number;customerEmail?:string;}){
 if(!paymentsEnabled())throw new Error("Payments are disabled until provider approval and configuration are complete.");
 const base=process.env.NEXT_PUBLIC_APP_URL!;
 if(input.provider==="STRIPE"){
  if(!process.env.STRIPE_SECRET_KEY)throw new Error("Stripe is not configured.");
  if(!input.stripeConnectedAccountId)throw new Error("This creator has not connected Stripe.");
  const stripe=new Stripe(process.env.STRIPE_SECRET_KEY);
  const fee=Math.floor(input.amountCents*Math.min(Math.max(input.platformFeeBps??0,0),1000)/10000);
  const session=await stripe.checkout.sessions.create({
   mode:"payment",
   line_items:[{quantity:1,price_data:{currency:input.currency.toLowerCase(),unit_amount:input.amountCents,product_data:{name:input.title}}}],
   payment_intent_data:{...(input.customerEmail?{receipt_email:input.customerEmail}:{}),transfer_data:{destination:input.stripeConnectedAccountId},...(fee>0?{application_fee_amount:fee}:{})},
   metadata:{paymentId:input.paymentId,creatorSlug:input.creatorSlug,linkSlug:input.linkSlug},
   success_url:`${base}/pay/success?session_id={CHECKOUT_SESSION_ID}`,
   cancel_url:`${base}/p/${input.creatorSlug}/${input.linkSlug}?cancelled=1`
  });
  if(!session.url)throw new Error("Stripe did not return a checkout URL.");
  return {url:session.url,providerId:session.id};
 }
 throw new Error("Square creator settlement is not enabled yet. Connect Square is available, but payment routing and application-fee collection require Square marketplace approval and a validated seller-payment implementation.");
}
