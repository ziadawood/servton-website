import {
  extractGeoAndIp,
  getSupabaseAdmin,
  getSupabasePublicAuth,
  hashPassword,
  jsonResponse,
  verifyPassword,
} from './_lib/servtonBackend.js';

interface LoginPayload {
  email: string;
  password?: string;
  mode: 'password' | 'magic_link' | 'reset_password';
  redirectTo?: string;
}

function resolveSafeRedirect(
  request: Request,
  mode: 'magic_link' | 'reset_password',
  requested?: string
): string {
  const pathSuffix = mode === 'reset_password' ? '/auth-reset' : '/auth-callback';
  const originHeader = request.headers.get('origin');
  const candidates = [requested, originHeader];

  for (const raw of candidates) {
    if (!raw) continue;
    try {
      const parsed = new URL(raw);
      if (
        parsed.protocol === 'https:' &&
        /^([a-z0-9-]+\.)?(servton\.com|vercel\.app)$/i.test(parsed.hostname)
      ) {
        // Always include a path after origin so Supabase glob patterns like
        // https://*.vercel.app/** and https://servton.com/** match reliably!
        return `${parsed.origin}${pathSuffix}`;
      }
    } catch {
      // Ignore malformed candidate
    }
  }
  return `https://servton.com${pathSuffix}`;
}

export async function POST(request: Request): Promise<Response> {
  try {
    const supabase = getSupabaseAdmin();
    const supabaseAuth = getSupabasePublicAuth();
    if (!supabase || !supabaseAuth) {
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
    const mode =
      body.mode === 'magic_link'
        ? 'magic_link'
        : body.mode === 'reset_password'
        ? 'reset_password'
        : 'password';
    const password = body.password || '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: 'Please enter a valid work email.' }, 400);
    }

    const geo = extractGeoAndIp(request);

    const { data: account, error: lookupErr } = await supabase
      .from('trial_signups')
      .select(
        'id, auth_user_id, workspace_slug, owner_full_name, work_email, password_hash, business_name, business_track, industry, service_city, service_state, is_dfw_launch_market, selected_plan, trial_starts_at, trial_ends_at, trial_status, estimated_monthly_recovery_usd'
      )
      .ilike('work_email', email)
      .maybeSingle();

    if (lookupErr) {
      console.error('[api/login] Lookup error:', lookupErr);
      return jsonResponse({ error: 'Unable to verify credentials right now.' }, 500);
    }

    if (!account) {
      await supabase.from('login_events').insert({
        trial_signup_id: null,
        email_attempted: email,
        login_method: mode === 'reset_password' ? 'magic_link' : mode,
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

    const redirectTo = resolveSafeRedirect(
      request,
      mode === 'reset_password' ? 'reset_password' : 'magic_link',
      body.redirectTo
    );

    // Ensure a Supabase Auth user exists for this trial account (so OTP / reset emails always work)
    if (!account.auth_user_id) {
      try {
        const { data: createdAuth } = await supabase.auth.admin.createUser({
          email: account.work_email,
          email_confirm: true,
          user_metadata: {
            owner_full_name: account.owner_full_name,
            business_name: account.business_name,
            workspace_slug: account.workspace_slug,
          },
        });
        if (createdAuth?.user?.id) {
          await supabase
            .from('trial_signups')
            .update({ auth_user_id: createdAuth.user.id })
            .eq('id', account.id);
        }
      } catch (e) {
        console.error('[api/login] Backfill auth user non-fatal:', e);
      }
    }

    // MODE 1: REAL MAGIC LINK EMAIL VIA SUPABASE AUTH
    if (mode === 'magic_link') {
      const { error: otpErr } = await supabaseAuth.auth.signInWithOtp({
        email: account.work_email,
        options: {
          shouldCreateUser: false,
          emailRedirectTo: redirectTo,
        },
      });

      if (otpErr) {
        console.error('[api/login] Supabase signInWithOtp failed:', otpErr);
        const isRateLimit =
          otpErr.status === 429 || /rate limit|too many/i.test(otpErr.message || '');
        return jsonResponse(
          {
            error: isRateLimit
              ? 'Email rate limit reached (Supabase free tier allows a few emails/hour). Please wait a few minutes or sign in with your password.'
              : `Could not send Magic Link email: ${otpErr.message}`,
            code: isRateLimit ? 'RATE_LIMITED' : 'OTP_SEND_FAILED',
          },
          isRateLimit ? 429 : 502
        );
      }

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
        redirectTarget: redirectTo,
        message: `Magic sign-in link sent to ${account.work_email}! Check your inbox (and spam/promotions folder).`,
      });
    }

    // MODE 2: REAL PASSWORD RESET EMAIL VIA SUPABASE AUTH
    if (mode === 'reset_password') {
      const { error: resetErr } = await supabaseAuth.auth.resetPasswordForEmail(
        account.work_email,
        { redirectTo }
      );

      if (resetErr) {
        console.error('[api/login] Supabase resetPasswordForEmail failed:', resetErr);
        const isRateLimit =
          resetErr.status === 429 || /rate limit|too many/i.test(resetErr.message || '');
        return jsonResponse(
          {
            error: isRateLimit
              ? 'Email rate limit reached. Please wait a few minutes before requesting another reset link.'
              : `Could not send password reset email: ${resetErr.message}`,
          },
          isRateLimit ? 429 : 502
        );
      }

      return jsonResponse({
        status: 'reset_email_sent',
        redirectTarget: redirectTo,
        message: `Password reset email sent to ${account.work_email}! Click the link in your inbox to set a new password right here.`,
      });
    }

    // MODE 3: PASSWORD LOGIN (Verifies both scrypt hash AND Supabase Auth fallback!)
    if (!password) {
      return jsonResponse({ error: 'Please enter your password.' }, 400);
    }

    let valid =
      verifyPassword(password, account.password_hash) ||
      (password !== password.trim() && verifyPassword(password.trim(), account.password_hash));

    // Fallback: verify against Supabase Auth (in case user updated password via reset link)
    if (!valid) {
      const { data: authSignIn, error: authErr } =
        await supabaseAuth.auth.signInWithPassword({
          email: account.work_email,
          password,
        });
      if (!authErr && authSignIn?.user) {
        valid = true;
        // Sync updated password hash back to trial_signups
        await supabase
          .from('trial_signups')
          .update({ password_hash: hashPassword(password) })
          .eq('id', account.id);
      }
    }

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

      return jsonResponse(
        {
          error:
            'Incorrect email or password. Use the eye icon to check your typing, click "Forgot password?", or sign in with a Magic Link.',
          code: 'INVALID_PASSWORD',
        },
        401
      );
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
