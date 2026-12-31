-- WellMax admin notification outbox. 
-- Deploy the Edge Function and set its BREVO_API_KEY secret BEFORE running this file.
-- Does not change portal auth, membership, customer messages or existing policies.
begin;
create extension if not exists pg_net with schema extensions;
create extension if not exists pg_cron;

create table if not exists public.portal_admin_notification_outbox (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('registration','message')),
  source_id uuid not null,
  status text not null default 'queued' check (status in ('queued','sending','sent','failed')),
  attempts integer not null default 0 check (attempts >= 0),
  created_at timestamptz not null default now(),
  next_attempt_at timestamptz not null default now(),
  last_attempt_at timestamptz,
  sent_at timestamptz,
  failure_code text,
  unique (kind, source_id)
);
alter table public.portal_admin_notification_outbox enable row level security;
revoke all on public.portal_admin_notification_outbox from public, anon, authenticated;
grant select, update on public.portal_admin_notification_outbox to service_role;

create table if not exists public.portal_admin_notification_attempts (
  id bigint generated always as identity primary key,
  event_id uuid not null references public.portal_admin_notification_outbox(id),
  attempted_at timestamptz not null default now()
);
alter table public.portal_admin_notification_attempts enable row level security;
revoke all on public.portal_admin_notification_attempts from public, anon, authenticated;
create index if not exists wellmax_alert_attempt_time_idx on public.portal_admin_notification_attempts(attempted_at);

-- Only confirmed, ordinary client registrations, not raw signup requests.
create or replace function public.wellmax_queue_registration_alert()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if new.email_confirmed_at is null then return new; end if;
  if tg_op = 'UPDATE' then
    if old.email_confirmed_at is not null then return new; end if;
  end if;
  if exists (select 1 from public.profiles p where p.id = new.id and p.role = 'client' and not p.approved) then
    insert into public.portal_admin_notification_outbox(kind, source_id)
    values ('registration', new.id) on conflict (kind, source_id) do nothing;
  end if;
  return new;
exception when others then
  raise warning 'WellMax registration alert could not be queued (SQLSTATE %)', sqlstate;
  return new;
end;
$$;
revoke all on function public.wellmax_queue_registration_alert() from public, anon, authenticated;

create or replace function public.wellmax_queue_message_alert()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if exists (select 1 from public.profiles p
      join public.client_members cm on cm.user_id = p.id
      where p.id = new.sender_id and p.role = 'client' and p.approved and cm.client_id = new.client_id) then
    insert into public.portal_admin_notification_outbox(kind, source_id)
    values ('message', new.id) on conflict (kind, source_id) do nothing;
  end if;
  return new;
exception when others then
  raise warning 'WellMax message alert could not be queued (SQLSTATE %)', sqlstate;
  return new;
end;
$$;
revoke all on function public.wellmax_queue_message_alert() from public, anon, authenticated;

-- Only the service role may claim a real, previously queued event.
-- The random event ID is never sent to clients. Atomic claim prevents concurrent duplicates.
create or replace function public.wellmax_claim_admin_alert(event_id uuid)
returns table (id uuid, kind text, attempts integer)
language plpgsql security definer set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(132847530);
  -- Preserve the free Brevo quota for verification emails.
  if (select count(*) from public.portal_admin_notification_attempts q
      where q.attempted_at >= date_trunc('day', now() at time zone 'Asia/Singapore') at time zone 'Asia/Singapore') >= 60 then
    return;
  end if;
  return query with claimed as (
    update public.portal_admin_notification_outbox q
    set status = 'sending', attempts = q.attempts + 1, last_attempt_at = now(), failure_code = null
    where q.id = event_id and q.status = 'queued' and q.next_attempt_at <= now()
    returning q.id, q.kind, q.attempts
  ), logged as (
    insert into public.portal_admin_notification_attempts(event_id)
    select c.id from claimed c returning portal_admin_notification_attempts.event_id
  )
  select c.id, c.kind, c.attempts from claimed c join logged l on l.event_id = c.id;
end;
$$;
revoke all on function public.wellmax_claim_admin_alert(uuid) from public, anon, authenticated;
grant execute on function public.wellmax_claim_admin_alert(uuid) to service_role;

-- The dispatch job sends only opaque, random queue IDs, no API keys, user data or messages.
-- An unauthenticated caller cannot enumerate or create queue IDs, and cannot choose recipients or email content.
create or replace function public.wellmax_dispatch_admin_alerts()
returns void language plpgsql security definer set search_path = ''
as $$
declare event record;
begin
  if (select count(*) from public.portal_admin_notification_attempts q
      where q.attempted_at >= date_trunc('day', now() at time zone 'Asia/Singapore') at time zone 'Asia/Singapore') >= 60 then return; end if;
  for event in select q.id from public.portal_admin_notification_outbox q
    where q.status = 'queued' and q.next_attempt_at <= now()
    order by q.created_at limit 5
  loop
    perform net.http_post(
      url := 'https://ihlqzqejmitfwdyanhcy.supabase.co/functions/v1/wellmax-admin-notifications',
      headers := '{"content-type":"application/json"}'::jsonb,
      body := jsonb_build_object('event_id', event.id),
      timeout_milliseconds := 10000
    );
  end loop;
end;
$$;
revoke all on function public.wellmax_dispatch_admin_alerts() from public, anon, authenticated;

drop trigger if exists wellmax_notify_registration on auth.users;
create trigger wellmax_notify_registration
after insert or update of email_confirmed_at on auth.users
for each row execute function public.wellmax_queue_registration_alert();

drop trigger if exists wellmax_notify_client_message on public.messages;
create trigger wellmax_notify_client_message
after insert on public.messages for each row execute function public.wellmax_queue_message_alert();

-- Idempotent named job; zero HTTP requests when the queue is empty.
select cron.schedule('wellmax-admin-email-notifications', '* * * * *',
  'select public.wellmax_dispatch_admin_alerts();');
commit;

-- Health check (safe; contains counts only):
-- select kind, status, count(*) from public.portal_admin_notification_outbox group by kind, status;
-- Rollback without deleting any data:
-- select cron.unschedule('wellmax-admin-email-notifications');
-- drop trigger if exists wellmax_notify_registration on auth.users;
-- drop trigger if exists wellmax_notify_client_message on public.messages;
