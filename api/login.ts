import {
  extractGeoAndIp,
  getSupabaseAdmin,
  jsonResponse,
  verifyPassword,
} from './_lib/servtonBackend.js';

interface LoginPayload {
  email: string;
  password?: string;
  mode: 'password' | 'magic_link';
}

export async function POST(request: Request): Promise<Response> {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      console.error('[api/login] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
      return jsonResponse(
        {
          error:
            'Supabase database is not configured yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel Environment Variables.',
          code: 'SUPABASE_NOT_CONFIGURED',
        },
        503
      );
    }

    const body = (await request.json()) as Partial<LoginPayload>;
    const email = (body.email || '').trim().toLowerCase();
    const mode = body.mode === 'magic_link' ? 'magic_link' : 'password';
    const password = body.password || '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: 'Please enter a valid work email.' }, 400);
    }

    const geo = extractGeoAndIp(request);

    const { data: account, error: lookupErr } = await supabase
      .from('trial_signups')
      .select(
        'id, workspace_slug, owner_full_name, work_email, password_hash, business_name, business_track, industry, service_city, service_state, is_dfw_launch_market, selected_plan, trial_starts_at, trial_ends_at, trial_status, estimated_monthly_recovery_usd'
      )
      .eq('work_email', email)
      .maybeSingle();

    if (lookupErr) {
      console.error('[api/login] Lookup error:', lookupErr);
      return jsonResponse({ error: 'Unable to verify credentials right now.' }, 500);
    }

    if (!account) {
      await supabase.from('login_events').insert({
        trial_signup_id: null,
        email_attempted: email,
        login_method: mode,
        outcome: 'account_not_found',
        ip_address: geo.ipAddress,
        ip_hash: geo.ipHash,
        geo_country: geo.geoCountry,
        geo_region: geo.geoRegion,
        geo_city: geo.geoCity,
        geo_latitude: geo.geoLatitude,
        geo_longitude: geo.geoLongitude,
        user_agent: geo.userAgent,
        device_type: geo.deviceType,
      });

      return jsonResponse(
        {
          error: 'No Servton trial account found for this email. Start your 14-day free trial!',
          code: 'ACCOUNT_NOT_FOUND',
        },
        404
      );
    }

    if (mode === 'magic_link') {
      await supabase.from('login_events').insert({
        trial_signup_id: account.id,
        email_attempted: email,
        login_method: 'magic_link',
        outcome: 'magic_link_requested',
        ip_address: geo.ipAddress,
        ip_hash: geo.ipHash,
        geo_country: geo.geoCountry,
        geo_region: geo.geoRegion,
        geo_city: geo.geoCity,
        geo_latitude: geo.geoLatitude,
        geo_longitude: geo.geoLongitude,
        user_agent: geo.userAgent,
        device_type: geo.deviceType,
      });

      return jsonResponse({
        status: 'magic_link_sent',
        message: `Sign-in link logged & queued for ${email}.`,
      });
    }

    if (!password) {
      return jsonResponse({ error: 'Please enter your password.' }, 400);
    }

    const valid = verifyPassword(password, account.password_hash);
    if (!valid) {
      await supabase.from('login_events').insert({
        trial_signup_id: account.id,
        email_attempted: email,
        login_method: 'password',
        outcome: 'invalid_password',
        ip_address: geo.ipAddress,
        ip_hash: geo.ipHash,
        geo_country: geo.geoCountry,
        geo_region: geo.geoRegion,
        geo_city: geo.geoCity,
        geo_latitude: geo.geoLatitude,
        geo_longitude: geo.geoLongitude,
        user_agent: geo.userAgent,
        device_type: geo.deviceType,
      });

      return jsonResponse({ error: 'Incorrect email or password.' }, 401);
    }

    const nowIso = new Date().toISOString();
    await supabase
      .from('trial_signups')
      .update({ last_login_at: nowIso })
      .eq('id', account.id);

    await supabase.from('login_events').insert({
      trial_signup_id: account.id,
      email_attempted: email,
      login_method: 'password',
      outcome: 'success',
      ip_address: geo.ipAddress,
      ip_hash: geo.ipHash,
      geo_country: geo.geoCountry,
      geo_region: geo.geoRegion,
      geo_city: geo.geoCity,
      geo_latitude: geo.geoLatitude,
      geo_longitude: geo.geoLongitude,
      user_agent: geo.userAgent,
      device_type: geo.deviceType,
    });

    const daysRemaining = Math.max(
      0,
      Math.ceil((new Date(account.trial_ends_at).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    );

    return jsonResponse({
      status: 'ok',
      session: {
        id: account.id,
        workspaceSlug: account.workspace_slug,
        ownerFullName: account.owner_full_name,
        workEmail: account.work_email,
        businessName: account.business_name,
        businessTrack: account.business_track,
        industry: account.industry,
        serviceCity: account.service_city,
        serviceState: account.service_state,
        isDfwLaunchMarket: account.is_dfw_launch_market,
        selectedPlan: account.selected_plan,
        trialEndsAt: account.trial_ends_at,
        trialStatus: account.trial_status,
        daysRemaining,
        estimatedMonthlyRecoveryUsd: account.estimated_monthly_recovery_usd,
        loginGeo: {
          city: geo.geoCity,
          region: geo.geoRegion,
          country: geo.geoCountry,
        },
      },
    });
  } catch (err) {
    console.error('[api/login] Unexpected error:', err);
    return jsonResponse({ error: 'Unexpected server error signing in.' }, 500);
  }
}
