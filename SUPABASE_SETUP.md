# Servton Supabase Database Setup Guide

## 1. Run the SQL Migration in Supabase (1 minute)
1. Open your Supabase project (e.g. `https://supabase.com/dashboard` → Create Project **`servton-prod`** in US East / Central).
2. Go to **SQL Editor → New Query**.
3. Copy and run the entire file:
   - `supabase/migrations/001_servton_free_trial_schema.sql`

This creates:
- **`public.trial_signups`** — 14-day free trial accounts (no credit card required), trade/DFW classification, ICP Lead Score (0–100), projected monthly recovery, and anti-abuse risk score.
- **`public.signup_geo_marketing_telemetry`** — Server-derived IP, Vercel Edge Geolocation (`city`, `region`, `country`, `postal_code`, `lat/lng`, `timezone`), optional browser GPS, UTM tags, `gclid`/`fbclid`/`msclkid`, referrer, and device info.
- **`public.compliance_consent_logs`** — Immutable append-only TCPA / A2P 10DLC / Terms / Privacy / Marketing audit trail with verbatim disclosure snapshots, IP, UA, and timestamp (protected by DB mutation-prevention trigger).
- **`public.login_events`** — Every login attempt (password or magic link) with IP, geo-location, device, and outcome.
- **BI Views:** `public.v_dfw_trial_pipeline` and `public.v_marketing_attribution_summary`.
- **Strict RLS:** Enabled on all 4 tables with zero anonymous client exposure.

## 2. Add Supabase Environment Variables to Vercel (30 seconds)
In **Vercel → `servton-website` → Settings → Environment Variables** (or via CLI `vercel env add`), add for **Preview** and **Production**:

| Variable | Where to find in Supabase |
| :--- | :--- |
| `SUPABASE_URL` | Project Settings → API → Project URL (`https://xxxx.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → `service_role` secret key *(server-side only!)* |
| `IP_HASH_SALT` | Optional random 32-char string for privacy-safe IP hashing |

## 3. Verify on Vercel Staging Before Approving `servton.com`
1. Open the Vercel Staging URL from GitHub Actions Stage 2.
2. Click **Start Free Trial**, complete the 3-step no-credit-card wizard, and verify your new row appears in Supabase Table Editor (`trial_signups`, `signup_geo_marketing_telemetry`, `compliance_consent_logs`, `login_events`).
3. Click **Log in**, sign in with the email & password you just created, and verify the live 14-day trial workspace card + new `login_events` audit row!
4. Only after you are 100% happy on Vercel Staging, approve **Stage 3 (`production-servton-com`)** in GitHub Actions to release to `https://servton.com`.
