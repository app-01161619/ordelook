create table if not exists public.seller_payment_details (
  seller_id uuid primary key references public.sellers(id) on delete cascade,
  details text not null default '' check (char_length(details) <= 500),
  updated_at timestamptz not null default now()
);
alter table public.seller_payment_details enable row level security;
drop policy if exists payment_details_own on public.seller_payment_details;
create policy payment_details_own on public.seller_payment_details for all to authenticated
  using (seller_id = (select auth.uid())) with check (seller_id = (select auth.uid()));
revoke all on public.seller_payment_details from anon;
grant select, insert, update on public.seller_payment_details to authenticated;

create or replace function public.get_customer_payment_details(p_public_token text)
returns text language sql security definer set search_path to public as $$
  select nullif(d.details, '')
  from public.qr_codes q
  join public.order_items oi on oi.id = q.order_item_id
  join public.orders o on o.id = oi.order_id
  join public.seller_payment_details d on d.seller_id = o.seller_id
  where q.public_token = p_public_token and q.status = 'assigned' and o.cancelled_at is null
    and (select coalesce(sum(i.total_price), 0) from public.order_items i
         where i.order_id = o.id and i.cancelled_at is null)
      > (select coalesce(sum(p.amount), 0) from public.payments p
         where p.order_id = o.id and (p.proof_status is null or p.proof_status = 'confirmed'))
  limit 1;
$$;
revoke all on function public.get_customer_payment_details(text) from public;
grant execute on function public.get_customer_payment_details(text) to anon, authenticated;
