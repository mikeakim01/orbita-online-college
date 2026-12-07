'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createAdminClient } from '@/lib/supabase/admin';
import { requireSession } from '@/lib/portal';
import { slotsFor } from '@/lib/documents';
import { site } from '@/lib/site';
import { APPLICATION_FEE_USD, APPLICATION_FEE_LABEL } from '@/lib/payments';
import { createOrder, paypalConfigured } from '@/lib/paypal';

const back = (id: string, msg: string): never => redirect('/applications/' + id + '?payerror=' + encodeURIComponent(msg));

/** Sends the student to PayPal to pay the application fee. Allowed once every required document is verified. */
export async function startPayment(f: FormData): Promise<void> {
  const id = String(f.get('applicationId') ?? '');
  const { supabase, user } = await requireSession('/applications/' + id);
  const { data: a } = await supabase.from('applications').select('*').eq('id', id).eq('user_id', user.id).maybeSingle();
  if (!a) redirect('/applications');
  if (a.status === 'rejected') back(id, 'This application was not approved, so no fee is due.');
  if (a.fee_status === 'paid') redirect('/applications/' + id + '?paid=1');
  if (!paypalConfigured()) back(id, 'Online payment is not switched on yet. Please contact admissions.');

  const { data: docs } = await supabase.from('application_documents').select('doc_type, verified').eq('application_id', id);
  const need = slotsFor(a.level).filter((s) => s.required);
  const ready = need.every((s) => (docs ?? []).some((d) => d.doc_type === s.key && d.verified));
  if (!ready) back(id, 'The fee can be paid once admissions has verified all your required documents.');

  const h = headers();
  const host = h.get('x-forwarded-host') ?? h.get('host');
  const origin = (process.env.NEXT_PUBLIC_SITE_URL ?? (host ? (h.get('x-forwarded-proto') ?? 'https') + '://' + host : '')).replace(/\/$/, '');
  let approveUrl = '';
  try {
    const order = await createOrder({
      applicationId: id,
      amountUsd: APPLICATION_FEE_USD,
      description: 'Application fee (' + APPLICATION_FEE_LABEL + '), ' + site.name,
      returnUrl: origin + '/applications/' + id + '/pay-return',
      cancelUrl: origin + '/applications/' + id + '?payerror=' + encodeURIComponent('Payment was cancelled. You can try again any time.'),
      brand: site.name,
    });
    const { error } = await createAdminClient().from('applications').update({ paypal_order_id: order.id }).eq('id', id);
    if (error) back(id, /paypal_order_id|fee_status/.test(error.message) ? 'Payments are not set up in the database yet: run supabase/add-payments.sql.' : error.message);
    approveUrl = order.approveUrl;
  } catch (e) {
    back(id, e instanceof Error ? e.message : 'Could not start the payment.');
  }
  redirect(approveUrl);
}
