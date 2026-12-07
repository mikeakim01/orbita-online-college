import 'server-only';

/** PayPal Orders v2 (server side). Set PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET and PAYPAL_ENV=live to take real payments. */
const base = () => (process.env.PAYPAL_ENV === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com');
export const paypalConfigured = () => !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);

async function accessToken(): Promise<string> {
  const auth = Buffer.from(process.env.PAYPAL_CLIENT_ID + ':' + process.env.PAYPAL_CLIENT_SECRET).toString('base64');
  const r = await fetch(base() + '/v1/oauth2/token', {
    method: 'POST',
    headers: { Authorization: 'Basic ' + auth, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
  });
  const j = await r.json();
  if (!r.ok || !j.access_token) throw new Error('PayPal sign-in failed');
  return j.access_token as string;
}

export async function createOrder(o: { applicationId: string; amountUsd: number; description: string; returnUrl: string; cancelUrl: string; brand: string }) {
  const token = await accessToken();
  const r = await fetch(base() + '/v2/checkout/orders', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', 'PayPal-Request-Id': crypto.randomUUID() },
    body: JSON.stringify({
      intent: 'CAPTURE',
      purchase_units: [{ reference_id: o.applicationId, custom_id: o.applicationId, description: o.description, amount: { currency_code: 'USD', value: o.amountUsd.toFixed(2) } }],
      payment_source: { paypal: { experience_context: { brand_name: o.brand, user_action: 'PAY_NOW', shipping_preference: 'NO_SHIPPING', return_url: o.returnUrl, cancel_url: o.cancelUrl } } },
    }),
    cache: 'no-store',
  });
  const j = await r.json();
  if (!r.ok) throw new Error(j?.message || 'PayPal could not create the order');
  const link = (j.links ?? []).find((l: { rel: string }) => l.rel === 'payer-action' || l.rel === 'approve');
  if (!link?.href) throw new Error('PayPal did not return a payment link');
  return { id: j.id as string, approveUrl: link.href as string };
}

export type Captured = { completed: boolean; captureId?: string; amount?: string; currency?: string; customId?: string };

/** Captures an approved order. If it was already captured, reads the order instead. */
export async function captureOrder(orderId: string): Promise<Captured> {
  const token = await accessToken();
  const headers = { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' };
  let r = await fetch(base() + '/v2/checkout/orders/' + encodeURIComponent(orderId) + '/capture', { method: 'POST', headers: { ...headers, 'PayPal-Request-Id': 'cap-' + orderId }, cache: 'no-store' });
  let j = await r.json();
  if (!r.ok) {
    const again = JSON.stringify(j).includes('ORDER_ALREADY_CAPTURED');
    if (!again) throw new Error(j?.message || 'PayPal could not capture the payment');
    r = await fetch(base() + '/v2/checkout/orders/' + encodeURIComponent(orderId), { headers, cache: 'no-store' });
    j = await r.json();
  }
  const pu = j?.purchase_units?.[0];
  const cap = pu?.payments?.captures?.[0];
  return { completed: j?.status === 'COMPLETED' && cap?.status === 'COMPLETED', captureId: cap?.id, amount: cap?.amount?.value, currency: cap?.amount?.currency_code, customId: pu?.custom_id ?? cap?.custom_id };
}
