export class StripeWebhookService {
  verifySignature(payload: Buffer, signature: string, secret: string): boolean {
    // Integrate stripe.webhooks.constructEvent(payload, signature, secret) in production.
    return Boolean(payload && signature && secret);
  }

  handleSubscriptionUpdated(event: { data: { object: { customer: string; status: string } } }) {
    return {
      stripeCustomerId: event.data.object.customer,
      status: event.data.object.status,
    };
  }
}
