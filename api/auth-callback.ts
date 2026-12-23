import {
  extractGeoAndIp,
  getSupabaseAdmin,
  hashPassword,
  jsonResponse,
} from './_lib/servtonBackend.js';

interface CallbackPayload {
  accessToken: string;
  newPassword?: string;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      return jsonResponse({ error: 'Supabase not configured.' }, 503);
    }

    const body = (await request.json()) as Partial<CallbackPayload>;
    const accessToken = (body.accessToken || '').trim();
    const newPassword = body.newPassword || '';

    if (!accessToken) {
      return jsonResponse({ error: 'Missing authentication token.' }, 400);
    }

    // Verify JWT directly with Supabase Auth
    const { data: userData, error: userErr } = await supabase.auth.getUser(accessToken);
    if (userErr || !userData?.user?.email) {
      console.error('[api/auth-callback] Token verification failed:', userErr);
      return jsonResponse(
        { error: 'This sign-in link has expired or is invalid. Please request a fresh link.' },
        401
      );
    }

    const email = userData.user.email.toLowerCase();
    const geo = extractGeoAndIp(request);

    const { data: account, error: lookupErr } = await supabase
      .from('trial_signups')
      .select(
        'id, workspace_slug, owner_full_name, work_email, business_name, business_track, industry, service_city, service_state, is_dfw_launch_market, selected_plan, trial_starts_at, trial_ends_at, trial_status, estimated_monthly_recovery_usd'
      )
      .ilike('work_email', email)
      .maybeSingle();

    if (lookupErr || !account) {
      return jsonResponse({ error: 'No Servton trial workspace found for this email.' }, 404);
    }

    // If user is completing a password recovery link, update password in BOTH Supabase Auth & trial_signups
    if (newPassword) {
      if (newPassword.length < 8) {
        return jsonResponse({ error: 'New password must be at least 8 characters.' }, 400);
      }
      await supabase.auth.admin.updateUserById(userData.user.id, { password: newPassword });
      await supabase
        .from('trial_signups')
        .update({
          password_hash: hashPassword(newPassword),
          last_login_at: new Date().toISOString(),
        })
        .eq('id', account.id);
    } else {
      await supabase
        .from('trial_signups')
        .update({ last_login_at: new Date().toISOString() })
        .eq('id', account.id);
    }

    await supabase.from('login_events').insert({
      trial_signup_id: account.id,
      email_attempted: email,
      login_method: 'magic_link',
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
      passwordUpdated: Boolean(newPassword),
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
    console.error('[api/auth-callback] Unexpected error:', err);
    return jsonResponse({ error: 'Unable to complete sign-in link.' }, 500);
  }
}
