/**
 * Paystack preparation (switched off until real keys are added).
 * No card payment is enabled by default; the bank transfer + booking flow stays live.
 * Secret key is server-only. Never log or return it to the browser.
 */

export const PAYSTACK_ENABLED =
  process.env.PAYSTACK_ENABLED === 'true' &&
  Boolean(process.env.PAYSTACK_SECRET_KEY) &&
  Boolean(process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY);

export type PaystackIntent = 'paid-call' | 'deposit-50';

export const PAYSTACK_AMOUNTS_KOBO: Record<PaystackIntent, number | null> = {
  // ₦15,000 paid call -> 1,500,000 kobo.
  'paid-call': 1500000,
  // 50% deposit depends on the agreed proposal amount; set at checkout time.
  'deposit-50': null,
};

export interface InitializePaystackInput {
  email: string;
  amountKobo: number;
  reference: string;
  callbackUrl: string;
  metadata?: Record<string, unknown>;
}

/** Server-only initializer. Throws if Paystack is not configured. */
export async function initializePaystackTransaction(input: InitializePaystackInput): Promise<{ authorization_url: string; reference: string }> {
  if (!PAYSTACK_ENABLED) throw new Error('Paystack is not enabled. Use the bank transfer flow.');

  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: input.email,
      amount: input.amountKobo,
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: input.metadata,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.status) throw new Error(data.message || 'Paystack initialization failed.');
  return { authorization_url: data.data.authorization_url, reference: data.data.reference };
}
