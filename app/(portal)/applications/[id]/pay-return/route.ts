import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { APPLICATION_FEE_USD } from '@/lib/payments';
import { captureOrder } from '@/lib/paypal';

export const dynamic = 'force-dynamic';

// PayPal sends the student back here after they approve the payment. We capture it and verify the amount.
export async function GET(req: Request, { params }: { params: { id: string } }) {
  const url = new URL(req.url);
  const to = (q: string) => Response.redirect(new URL('/applications/' + params.id + '?' + q, req.url), 302);
  const {
    data: { user },
  } = await createClient().auth.getUser();
  if (!user) return Response.redirect(new URL('/login?next=' + encodeURIComponent('/applications/' + params.id), req.url), 302);
  const admin = createAdminClient();
  const { data: a } = await admin.from('applications').select('id, user_id, fee_status, paypal_order_id').eq('id', params.id).maybeSingle();
  if (!a || a.user_id !== user.id) return new Response('Not found', { status: 404 });
  if (a.fee_status === 'paid') return to('paid=1');
  const token = url.searchParams.get('token');
  if (!token || token !== a.paypal_order_id) return to('payerror=' + encodeURIComponent('That payment link does not match this application.'));
  try {
    const c = await captureOrder(token);
    if (!c.completed) return to('payerror=' + encodeURIComponent('PayPal did not complete the payment. You have not been charged, or it is still pending.'));
    if (c.currency !== 'USD' || Number(c.amount) !== APPLICATION_FEE_USD || c.customId !== params.id) return to('payerror=' + encodeURIComponent('The payment did not match the application fee. Please contact admissions.'));
    const { error } = await admin.from('applications').update({ fee_status: 'paid', fee_amount: APPLICATION_FEE_USD, fee_paid_at: new Date().toISOString(), paypal_capture_id: c.captureId ?? null }).eq('id', params.id);
    if (error) return to('payerror=' + encodeURIComponent('Payment received but not recorded (' + error.message + '). Please contact admissions with your PayPal receipt.'));
    return to('paid=1');
  } catch (e) {
    return to('payerror=' + encodeURIComponent(e instanceof Error ? e.message : 'Could not confirm the payment.'));
  }
}
