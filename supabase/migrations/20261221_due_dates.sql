alter table public.orders add column if not exists due_date date;
alter table public.orders add column if not exists is_rush boolean not null default false;

create or replace function public.get_customer_due_date(p_public_token text)
returns date language sql security definer set search_path to public as $$
  select o.due_date
  from public.qr_codes q
  join public.order_items oi on oi.id = q.order_item_id
  join public.orders o on o.id = oi.order_id
  where q.public_token = p_public_token and q.status = 'assigned'
    and oi.cancelled_at is null and o.cancelled_at is null and o.handed_over_at is null
  limit 1;
$$;
revoke all on function public.get_customer_due_date(text) from public;
grant execute on function public.get_customer_due_date(text) to anon, authenticated;
