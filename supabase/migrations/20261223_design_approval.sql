insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('design-mockups', 'design-mockups', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

drop policy if exists design_mockups_insert_own on storage.objects;
create policy design_mockups_insert_own on storage.objects for insert to authenticated
  with check (bucket_id = 'design-mockups' and (storage.foldername(name))[1] = (select auth.uid())::text);

create table if not exists public.design_approvals (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  image_path text not null,
  status text not null default 'pending' check (status in ('pending','approved','changes')),
  comment text check (char_length(comment) <= 500),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);
create index if not exists design_approvals_item_idx on public.design_approvals (order_item_id, created_at desc);
alter table public.design_approvals enable row level security;
revoke all on public.design_approvals from anon, authenticated;
grant select, insert on public.design_approvals to authenticated;
drop policy if exists design_select_own on public.design_approvals;
create policy design_select_own on public.design_approvals for select to authenticated
  using (seller_id = (select auth.uid()));
drop policy if exists design_insert_own on public.design_approvals;
create policy design_insert_own on public.design_approvals for insert to authenticated
  with check (seller_id = (select auth.uid()) and status = 'pending' and exists (
    select 1 from public.order_items oi where oi.id = order_item_id and oi.seller_id = (select auth.uid())));

create or replace function public.design_for_token(p_public_token text)
returns setof public.design_approvals language sql stable security definer set search_path to public as $$
  select d.* from public.qr_codes q
  join public.order_items oi on oi.id = q.order_item_id
  join public.orders o on o.id = oi.order_id
  join public.design_approvals d on d.order_item_id = oi.id
  where q.public_token = p_public_token and q.status = 'assigned'
    and oi.cancelled_at is null and o.cancelled_at is null
  order by d.created_at desc limit 1;
$$;
revoke all on function public.design_for_token(text) from public, anon, authenticated;

create or replace function public.get_customer_design(p_public_token text)
returns jsonb language sql stable security definer set search_path to public as $$
  select jsonb_build_object('id', d.id, 'image_path', d.image_path, 'status', d.status, 'comment', d.comment)
  from public.design_for_token(p_public_token) d;
$$;

create or replace function public.decide_customer_design(p_public_token text, p_design_id uuid, p_decision text, p_comment text default null)
returns void language plpgsql security definer set search_path to public as $$
begin
  if p_decision not in ('approved','changes') then raise exception 'Unknown answer.'; end if;
  if p_decision = 'changes' and coalesce(trim(p_comment), '') = '' then raise exception 'Write what should change.'; end if;
  update public.design_approvals
     set status = p_decision, comment = left(nullif(trim(p_comment), ''), 500), decided_at = now()
   where id = p_design_id and status = 'pending'
     and id = (select d.id from public.design_for_token(p_public_token) d);
  if not found then raise exception 'This design was already answered or replaced. Reload the page.'; end if;
end;
$$;
revoke all on function public.get_customer_design(text), public.decide_customer_design(text, uuid, text, text) from public;
grant execute on function public.get_customer_design(text), public.decide_customer_design(text, uuid, text, text) to anon, authenticated;
