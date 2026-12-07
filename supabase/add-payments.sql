-- Run once in the Supabase SQL editor (safe to run again). Records the PayPal application-fee payment on each application.
alter table public.applications add column if not exists fee_status text not null default 'unpaid';
alter table public.applications add column if not exists fee_amount int;
alter table public.applications add column if not exists fee_paid_at timestamptz;
alter table public.applications add column if not exists paypal_order_id text;
alter table public.applications add column if not exists paypal_capture_id text;
