-- ============================================================================
-- Servton (servton.com) — 14-Day Free Trial, Login, Geo-IP, Marketing &
-- Compliance Audit Database Schema for Supabase (PostgreSQL)
--
-- Designed for no-credit-card SMB trade trials (Plumbing, HVAC, Construction,
-- Electrical, Roofing, Auto, Salons, Med Spas) launching in Dallas-Fort Worth.
--
-- Run this migration once in Supabase Dashboard -> SQL Editor -> New Query.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. CORE 14-DAY FREE TRIAL SIGNUPS (No Credit Card Required)
-- ----------------------------------------------------------------------------
create table if not exists public.trial_signups (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid null,
  workspace_slug text not null unique,
  owner_full_name text not null,
  work_email text not null unique,
  password_hash text not null,

  business_name text not null,
  business_track text not null check (business_track in ('trades', 'appointments')),
  industry text not null,
  phone_raw text not null,
  phone_e164 text not null,

  service_city text not null,
  service_state text not null default 'TX',
  service_zip text,
  is_dfw_launch_market boolean not null default false,

  team_size text not null default 'solo' check (team_size in ('solo', '2-5', '6-15', '16+')),
  est_missed_calls_per_week integer not null default 4 check (est_missed_calls_per_week between 1 and 100),
  current_software text not null default 'voicemail_only',

  selected_plan text not null default 'pro' check (selected_plan in ('starter', 'pro')),
  website_seo_addon_interest boolean not null default false,
  credit_card_required boolean not null default false,

  trial_starts_at timestamptz not null default now(),
  trial_ends_at timestamptz not null default (now() + interval '14 days'),
  trial_status text not null default 'active' check (
    trial_status in ('active', 'expiring_soon', 'converted', 'expired', 'flagged_review')
  ),

  -- Data Science Lead Qualification & Anti-Abuse Scoring
  icp_lead_score integer not null default 50 check (icp_lead_score between 0 and 100),
  estimated_monthly_recovery_usd integer not null default 0,
  abuse_risk_score integer not null default 0 check (abuse_risk_score between 0 and 100),
  abuse_flags text[] not null default '{}',

  last_login_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_trial_signups_email on public.trial_signups (lower(work_email));
create index if not exists idx_trial_signups_phone on public.trial_signups (phone_e164);
create index if not exists idx_trial_signups_dfw_score on public.trial_signups (is_dfw_launch_market, icp_lead_score desc);
create index if not exists idx_trial_signups_trial_ends on public.trial_signups (trial_ends_at);

-- ----------------------------------------------------------------------------
-- 2. GEO-LOCATION, IP & MULTI-TOUCH MARKETING ATTRIBUTION TELEMETRY
-- ----------------------------------------------------------------------------
create table if not exists public.signup_geo_marketing_telemetry (
  id uuid primary key default gen_random_uuid(),
  trial_signup_id uuid not null references public.trial_signups(id) on delete cascade,

  -- Network & Server-Derived IP Geolocation (Vercel Edge Headers)
  ip_address inet null,
  ip_hash text null,
  geo_source text not null default 'vercel_ip_edge' check (
    geo_source in ('vercel_ip_edge', 'browser_gps_plus_ip', 'unknown')
  ),
  geo_country text null,
  geo_region text null,
  geo_city text null,
  geo_postal_code text null,
  geo_latitude double precision null,
  geo_longitude double precision null,
  geo_timezone text null,

  -- Optional Explicit-Consent Browser GPS Coordinates
  browser_gps_latitude double precision null,
  browser_gps_longitude double precision null,
  browser_gps_accuracy_m double precision null,

  -- Multi-Touch Marketing Attribution
  utm_source text null,
  utm_medium text null,
  utm_campaign text null,
  utm_term text null,
  utm_content text null,
  gclid text null,
  fbclid text null,
  msclkid text null,
  referrer_url text null,
  landing_page_url text null,
  signup_trigger_source text null,

  -- Client & Device Telemetry
  user_agent text null,
  device_type text not null default 'desktop' check (device_type in ('mobile', 'tablet', 'desktop')),
  browser_language text null,
  screen_resolution text null,
  client_timezone text null,

  created_at timestamptz not null default now()
);

create index if not exists idx_geo_telemetry_signup on public.signup_geo_marketing_telemetry (trial_signup_id);
create index if not exists idx_geo_telemetry_ip_hash on public.signup_geo_marketing_telemetry (ip_hash, created_at desc);
create index if not exists idx_geo_telemetry_utm on public.signup_geo_marketing_telemetry (utm_source, utm_campaign);
create index if not exists idx_geo_telemetry_city on public.signup_geo_marketing_telemetry (geo_region, geo_city);

-- ----------------------------------------------------------------------------
-- 3. IMMUTABLE COMPLIANCE CONSENT AUDIT LOG (TCPA / A2P 10DLC / CCPA / TDPSA)
-- ----------------------------------------------------------------------------
create table if not exists public.compliance_consent_logs (
  id uuid primary key default gen_random_uuid(),
  trial_signup_id uuid not null references public.trial_signups(id) on delete cascade,
  work_email text not null,
  phone_e164 text not null,
  consent_type text not null check (
    consent_type in ('terms_and_privacy', 'tcpa_a2p_sms', 'marketing_email', 'browser_geolocation')
  ),
  granted boolean not null,
  policy_version text not null default '2026-12-v1',
  consent_text_snapshot text not null,
  ip_address inet null,
  user_agent text null,
  page_url text null,
  consented_at timestamptz not null default now()
);

create index if not exists idx_consent_logs_signup on public.compliance_consent_logs (trial_signup_id, consent_type);
create index if not exists idx_consent_logs_phone on public.compliance_consent_logs (phone_e164, consent_type);

-- Prevent modification or deletion of regulatory consent records (tamper-evident)
create or replace function public.prevent_consent_mutation()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  raise exception 'compliance_consent_logs is append-only and cannot be modified or deleted';
end;
$$;

drop trigger if exists trg_prevent_consent_update on public.compliance_consent_logs;
create trigger trg_prevent_consent_update
  before update or delete on public.compliance_consent_logs
  for each row execute function public.prevent_consent_mutation();

-- ----------------------------------------------------------------------------
-- 4. LOGIN & ACCESS AUDIT LOG (With IP + Geo + Device Security Telemetry)
-- ----------------------------------------------------------------------------
create table if not exists public.login_events (
  id uuid primary key default gen_random_uuid(),
  trial_signup_id uuid null references public.trial_signups(id) on delete set null,
  email_attempted text not null,
  login_method text not null check (login_method in ('password', 'magic_link', 'signup_auto_login')),
  outcome text not null check (
    outcome in ('success', 'invalid_password', 'account_not_found', 'magic_link_requested', 'rate_limited')
  ),
  ip_address inet null,
  ip_hash text null,
  geo_country text null,
  geo_region text null,
  geo_city text null,
  geo_latitude double precision null,
  geo_longitude double precision null,
  user_agent text null,
  device_type text not null default 'desktop',
  created_at timestamptz not null default now()
);

create index if not exists idx_login_events_email on public.login_events (lower(email_attempted), created_at desc);
create index if not exists idx_login_events_signup on public.login_events (trial_signup_id, created_at desc);

-- Auto-update updated_at on trial_signups
create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_trial_signups_updated_at on public.trial_signups;
create trigger trg_trial_signups_updated_at
  before update on public.trial_signups
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. STRICT ROW LEVEL SECURITY (Server-Side Service Role Only)
-- ----------------------------------------------------------------------------
alter table public.trial_signups enable row level security;
alter table public.signup_geo_marketing_telemetry enable row level security;
alter table public.compliance_consent_logs enable row level security;
alter table public.login_events enable row level security;

-- No anon/public policies are granted so raw PII, IP addresses, password hashes,
-- and compliance logs can NEVER be queried directly from the browser.
-- Vercel Serverless Functions access these tables securely with SUPABASE_SERVICE_ROLE_KEY.

-- ----------------------------------------------------------------------------
-- 6. DATA SCIENCE & MARKETING ANALYTICS VIEWS
-- ----------------------------------------------------------------------------
create or replace view public.v_dfw_trial_pipeline
with (security_invoker = true) as
select
  ts.id,
  ts.workspace_slug,
  ts.business_name,
  ts.owner_full_name,
  ts.work_email,
  ts.phone_e164,
  ts.industry,
  ts.business_track,
  ts.service_city,
  ts.service_state,
  ts.service_zip,
  ts.is_dfw_launch_market,
  ts.team_size,
  ts.est_missed_calls_per_week,
  ts.current_software,
  ts.selected_plan,
  ts.icp_lead_score,
  ts.estimated_monthly_recovery_usd,
  ts.abuse_risk_score,
  ts.trial_status,
  ts.trial_starts_at,
  ts.trial_ends_at,
  greatest(0, ceil(extract(epoch from (ts.trial_ends_at - now())) / 86400.0))::int as days_remaining,
  gt.ip_address,
  gt.geo_city as ip_geo_city,
  gt.geo_region as ip_geo_region,
  gt.utm_source,
  gt.utm_medium,
  gt.utm_campaign,
  gt.device_type,
  ts.created_at
from public.trial_signups ts
left join public.signup_geo_marketing_telemetry gt on gt.trial_signup_id = ts.id
order by ts.is_dfw_launch_market desc, ts.icp_lead_score desc, ts.created_at desc;

create or replace view public.v_marketing_attribution_summary
with (security_invoker = true) as
select
  coalesce(gt.utm_source, 'direct_organic') as channel,
  coalesce(gt.utm_campaign, '(none)') as campaign,
  coalesce(gt.geo_city, ts.service_city) as market_city,
  count(ts.id) as total_trials,
  count(*) filter (where ts.is_dfw_launch_market) as dfw_trials,
  round(avg(ts.icp_lead_score), 1) as avg_icp_score,
  round(avg(ts.estimated_monthly_recovery_usd), 0) as avg_projected_monthly_recovery_usd,
  count(*) filter (where ts.selected_plan = 'pro') as pro_plan_trials,
  count(*) filter (where ts.abuse_risk_score >= 50) as flagged_risk_trials
from public.trial_signups ts
left join public.signup_geo_marketing_telemetry gt on gt.trial_signup_id = ts.id
group by 1, 2, 3
order by total_trials desc;

-- Revoke public REST Data API exposure from views & base tables for anon/authenticated
revoke all on public.trial_signups from anon, authenticated;
revoke all on public.signup_geo_marketing_telemetry from anon, authenticated;
revoke all on public.compliance_consent_logs from anon, authenticated;
revoke all on public.login_events from anon, authenticated;
revoke all on public.v_dfw_trial_pipeline from anon, authenticated;
revoke all on public.v_marketing_attribution_summary from anon, authenticated;
