-- Servton Mobile App (End-User Business Owner + Admin Backoffice) Schema
-- Target: Supabase PostgreSQL (lfvhnhcvnbduzzsntsje)
-- Follows strict RLS isolation using (SELECT auth.uid()) and indexed foreign keys.

create table if not exists public.app_user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  trial_signup_id uuid references public.trial_signups(id) on delete set null,
  role text not null check (role in ('business_owner', 'admin_operator')) default 'business_owner',
  created_at timestamptz not null default now()
);

create index if not exists idx_app_user_roles_trial_signup_id
  on public.app_user_roles(trial_signup_id);

create table if not exists public.device_push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  platform text not null check (platform in ('ios', 'android')),
  device_class text not null check (device_class in ('phone', 'tablet')) default 'phone',
  expo_push_token text not null unique,
  updated_at timestamptz not null default now()
);

create index if not exists idx_device_push_tokens_user_id
  on public.device_push_tokens(user_id);

create table if not exists public.mobile_leads (
  id uuid primary key default gen_random_uuid(),
  trial_signup_id uuid not null references public.trial_signups(id) on delete cascade,
  caller_name text not null,
  caller_phone_e164 text not null,
  issue_summary text not null,
  stage text not null check (stage in ('new', 'quoted', 'scheduled', 'paid')) default 'new',
  urgent boolean not null default false,
  text_consent text not null check (text_consent in ('agreed', 'call_only', 'opted_out')) default 'call_only',
  source text not null check (source in ('missed_call', 'voicemail', 'whatsapp', 'web_form')) default 'missed_call',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_mobile_leads_tenant_stage
  on public.mobile_leads(trial_signup_id, stage, created_at desc);

create table if not exists public.carrier_registrations (
  id uuid primary key default gen_random_uuid(),
  trial_signup_id uuid not null unique references public.trial_signups(id) on delete cascade,
  legal_business_name text not null,
  ein_last4 text,
  status text not null check (status in ('pending_submission', 'under_review', 'approved', 'action_required')) default 'pending_submission',
  tcr_brand_id text,
  tcr_campaign_id text,
  reviewed_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

-- Enable strict Row Level Security on all mobile tables
alter table public.app_user_roles enable row level security;
alter table public.device_push_tokens enable row level security;
alter table public.mobile_leads enable row level security;
alter table public.carrier_registrations enable row level security;

-- Helper function to check admin_operator role cleanly
create or replace function public.is_admin_operator()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.app_user_roles
    where user_id = (select auth.uid())
      and role = 'admin_operator'
  );
$$;

-- RLS Policies: app_user_roles
create policy "Users can read own role or admin reads all"
  on public.app_user_roles for select
  to authenticated
  using (user_id = (select auth.uid()) or public.is_admin_operator());

-- RLS Policies: device_push_tokens
create policy "Users manage own device push tokens"
  on public.device_push_tokens for all
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- RLS Policies: mobile_leads (tenant-scoped + admin operator visibility)
create policy "Owners and admins can access tenant leads"
  on public.mobile_leads for all
  to authenticated
  using (
    public.is_admin_operator()
    or exists (
      select 1 from public.app_user_roles r
      where r.user_id = (select auth.uid())
        and r.trial_signup_id = mobile_leads.trial_signup_id
    )
  )
  with check (
    public.is_admin_operator()
    or exists (
      select 1 from public.app_user_roles r
      where r.user_id = (select auth.uid())
        and r.trial_signup_id = mobile_leads.trial_signup_id
    )
  );

-- RLS Policies: carrier_registrations
create policy "Owners read own carrier status and admins manage all"
  on public.carrier_registrations for select
  to authenticated
  using (
    public.is_admin_operator()
    or exists (
      select 1 from public.app_user_roles r
      where r.user_id = (select auth.uid())
        and r.trial_signup_id = carrier_registrations.trial_signup_id
    )
  );

create policy "Admins manage carrier registrations"
  on public.carrier_registrations for all
  to authenticated
  using (public.is_admin_operator())
  with check (public.is_admin_operator());
