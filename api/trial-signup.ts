import {
  CONSENT_SNAPSHOTS,
  POLICY_VERSION,
  computeAbuseRisk,
  computeEstimatedMonthlyRecovery,
  computeIcpLeadScore,
  extractGeoAndIp,
  generateWorkspaceSlug,
  getSupabaseAdmin,
  hashPassword,
  isDfwLaunchMarket,
  jsonResponse,
  normalizeUsPhone,
} from './_lib/servtonBackend.js';

interface TrialSignupPayload {
  ownerFullName: string;
  workEmail: string;
  password: string;
  businessName: string;
  businessTrack: 'trades' | 'appointments';
  industry: string;
  phone: string;
  serviceCity: string;
  serviceState?: string;
  serviceZip?: string;
  teamSize: 'solo' | '2-5' | '6-15' | '16+';
  estMissedCallsPerWeek: number;
  currentSoftware: string;
  selectedPlan: 'starter' | 'pro';
  websiteSeoAddonInterest?: boolean;
  consents: {
    termsAndPrivacy: boolean;
    tcpaSmsOptIn: boolean;
    marketingEmailOptIn: boolean;
    browserGeolocationGranted?: boolean;
  };
  browserGps?: {
    latitude: number;
    longitude: number;
    accuracyMeters?: number;
  } | null;
  marketing?: {
    utmSource?: string | null;
    utmMedium?: string | null;
    utmCampaign?: string | null;
    utmTerm?: string | null;
    utmContent?: string | null;
    gclid?: string | null;
    fbclid?: string | null;
    msclkid?: string | null;
    referrerUrl?: string | null;
    landingPageUrl?: string | null;
    signupTriggerSource?: string | null;
    browserLanguage?: string | null;
    screenResolution?: string | null;
    clientTimezone?: string | null;
  };
}

export async function POST(request: Request): Promise<Response> {
  try {
    const supabase = getSupabaseAdmin();
    if (!supabase) {
      console.error('[api/trial-signup] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
      return jsonResponse(
        {
          error:
            'Supabase database is not configured yet. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Vercel Environment Variables.',
          code: 'SUPABASE_NOT_CONFIGURED',
        },
        503
      );
    }

    const body = (await request.json()) as Partial<TrialSignupPayload>;

    const ownerFullName = (body.ownerFullName || '').trim();
    const workEmail = (body.workEmail || '').trim().toLowerCase();
    const password = body.password || '';
    const businessName = (body.businessName || '').trim();
    const businessTrack = body.businessTrack === 'appointments' ? 'appointments' : 'trades';
    const industry = (body.industry || 'Plumbing').trim();
    const phoneRaw = (body.phone || '').trim();
    const serviceCity = (body.serviceCity || '').trim();
    const serviceState = (body.serviceState || 'TX').trim().toUpperCase().slice(0, 20);
    const serviceZip = (body.serviceZip || '').trim().slice(0, 12) || null;
    const teamSize =
      body.teamSize && ['solo', '2-5', '6-15', '16+'].includes(body.teamSize)
        ? body.teamSize
        : 'solo';
    const estMissedCallsPerWeek = Math.min(
      100,
      Math.max(1, Number(body.estMissedCallsPerWeek) || 4)
    );
    const currentSoftware = (body.currentSoftware || 'voicemail_only').trim();
    const selectedPlan = body.selectedPlan === 'starter' ? 'starter' : 'pro';
    const websiteSeoAddonInterest = Boolean(body.websiteSeoAddonInterest);

    // Server-side validation
    if (!ownerFullName || ownerFullName.length < 2) {
      return jsonResponse({ error: 'Please enter your full name.' }, 400);
    }
    if (!workEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      return jsonResponse({ error: 'Please enter a valid work email address.' }, 400);
    }
    if (password.length < 8) {
      return jsonResponse(
        { error: 'Please create a password with at least 8 characters.' },
        400
      );
    }
    if (!businessName || businessName.length < 2) {
      return jsonResponse({ error: 'Please enter your business name.' }, 400);
    }
    if (!phoneRaw || phoneRaw.replace(/\D/g, '').length < 10) {
      return jsonResponse(
        { error: 'Please enter a valid 10-digit US business phone number.' },
        400
      );
    }
    if (!serviceCity) {
      return jsonResponse({ error: 'Please enter your primary service city.' }, 400);
    }
    if (!body.consents?.termsAndPrivacy) {
      return jsonResponse(
        {
          error:
            'Please agree to the Terms and Conditions, Privacy Policy and Acceptable Use Policy to create your account.',
        },
        400
      );
    }

    const phoneE164 = normalizeUsPhone(phoneRaw);
    const geo = extractGeoAndIp(request);

    // Check duplicate email
    const { data: existingEmail } = await supabase
      .from('trial_signups')
      .select('id')
      .eq('work_email', workEmail)
      .maybeSingle();

    if (existingEmail) {
      return jsonResponse(
        {
          error: 'An account with this email already exists. Please use Log In instead.',
          code: 'EMAIL_ALREADY_EXISTS',
        },
        409
      );
    }

    // No-Credit-Card Trial Anti-Abuse Checks (24h IP velocity & duplicate phone)
    let recentSameIpSignups = 0;
    if (geo.ipHash) {
      const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const { count } = await supabase
        .from('signup_geo_marketing_telemetry')
        .select('id', { count: 'exact', head: true })
        .eq('ip_hash', geo.ipHash)
        .gte('created_at', since24h);
      recentSameIpSignups = count || 0;
    }

    const { count: duplicatePhoneCount } = await supabase
      .from('trial_signups')
      .select('id', { count: 'exact', head: true })
      .eq('phone_e164', phoneE164);

    const abuse = computeAbuseRisk({
      email: workEmail,
      recentSameIpSignups,
      duplicatePhoneCount: duplicatePhoneCount || 0,
    });

    if (abuse.flags.includes('disposable_email_domain')) {
      return jsonResponse(
        {
          error:
            'Please use a real business or personal email address (disposable email addresses are not eligible for a 14-day free trial).',
          code: 'DISPOSABLE_EMAIL_BLOCKED',
        },
        400
      );
    }

    // Data Science Lead Scoring & DFW Market Classification
    const isDfw = isDfwLaunchMarket(serviceCity, serviceState, serviceZip, geo.geoCity);
    const estimatedMonthlyRecoveryUsd = computeEstimatedMonthlyRecovery(
      industry,
      estMissedCallsPerWeek
    );
    const icpLeadScore = computeIcpLeadScore({
      industry,
      isDfw,
      teamSize,
      missedCallsPerWeek: estMissedCallsPerWeek,
      currentSoftware,
      selectedPlan,
      tcpaOptIn: Boolean(body.consents?.tcpaSmsOptIn),
    });

    const workspaceSlug = generateWorkspaceSlug(businessName);
    const passwordHash = hashPassword(password);
    const trialStartsAt = new Date();
    const trialEndsAt = new Date(trialStartsAt.getTime() + 14 * 24 * 60 * 60 * 1000);
    const trialStatus = abuse.score >= 70 ? 'flagged_review' : 'active';

    // Best-effort Supabase Auth user provisioning (non-blocking if auth already exists)
    let authUserId: string | null = null;
    try {
      const { data: authData } = await supabase.auth.admin.createUser({
        email: workEmail,
        password,
        email_confirm: true,
        user_metadata: {
          owner_full_name: ownerFullName,
          business_name: businessName,
          workspace_slug: workspaceSlug,
          industry,
          service_city: serviceCity,
        },
      });
      authUserId = authData?.user?.id || null;
    } catch (authErr) {
      console.error('[api/trial-signup] Supabase Auth createUser non-fatal error:', authErr);
    }

    // 1. Insert Core Trial Signup
    const { data: createdTrial, error: trialErr } = await supabase
      .from('trial_signups')
      .insert({
        auth_user_id: authUserId,
        workspace_slug: workspaceSlug,
        owner_full_name: ownerFullName,
        work_email: workEmail,
        password_hash: passwordHash,
        business_name: businessName,
        business_track: businessTrack,
        industry,
        phone_raw: phoneRaw,
        phone_e164: phoneE164,
        service_city: serviceCity,
        service_state: serviceState,
        service_zip: serviceZip,
        is_dfw_launch_market: isDfw,
        team_size: teamSize,
        est_missed_calls_per_week: estMissedCallsPerWeek,
        current_software: currentSoftware,
        selected_plan: selectedPlan,
        website_seo_addon_interest: websiteSeoAddonInterest,
        credit_card_required: false,
        trial_starts_at: trialStartsAt.toISOString(),
        trial_ends_at: trialEndsAt.toISOString(),
        trial_status: trialStatus,
        icp_lead_score: icpLeadScore,
        estimated_monthly_recovery_usd: estimatedMonthlyRecoveryUsd,
        abuse_risk_score: abuse.score,
        abuse_flags: abuse.flags,
        last_login_at: trialStartsAt.toISOString(),
      })
      .select(
        'id, workspace_slug, owner_full_name, work_email, business_name, business_track, industry, service_city, service_state, is_dfw_launch_market, selected_plan, trial_starts_at, trial_ends_at, trial_status, icp_lead_score, estimated_monthly_recovery_usd'
      )
      .single();

    if (trialErr || !createdTrial) {
      console.error('[api/trial-signup] Insert trial_signups failed:', trialErr);
      return jsonResponse(
        { error: 'Unable to create your trial workspace right now. Please try again.' },
        500
      );
    }

    const hasBrowserGps =
      body.browserGps &&
      Number.isFinite(body.browserGps.latitude) &&
      Number.isFinite(body.browserGps.longitude);

    // 2. Insert Geo-IP & Marketing Attribution Telemetry
    const { error: geoErr } = await supabase.from('signup_geo_marketing_telemetry').insert({
      trial_signup_id: createdTrial.id,
      ip_address: geo.ipAddress,
      ip_hash: geo.ipHash,
      geo_source: hasBrowserGps
        ? 'browser_gps_plus_ip'
        : geo.geoCity || geo.geoCountry
        ? 'vercel_ip_edge'
        : 'unknown',
      geo_country: geo.geoCountry,
      geo_region: geo.geoRegion,
      geo_city: geo.geoCity,
      geo_postal_code: geo.geoPostalCode,
      geo_latitude: geo.geoLatitude,
      geo_longitude: geo.geoLongitude,
      geo_timezone: geo.geoTimezone,
      browser_gps_latitude: hasBrowserGps ? body.browserGps!.latitude : null,
      browser_gps_longitude: hasBrowserGps ? body.browserGps!.longitude : null,
      browser_gps_accuracy_m: hasBrowserGps ? body.browserGps!.accuracyMeters ?? null : null,
      utm_source: body.marketing?.utmSource || null,
      utm_medium: body.marketing?.utmMedium || null,
      utm_campaign: body.marketing?.utmCampaign || null,
      utm_term: body.marketing?.utmTerm || null,
      utm_content: body.marketing?.utmContent || null,
      gclid: body.marketing?.gclid || null,
      fbclid: body.marketing?.fbclid || null,
      msclkid: body.marketing?.msclkid || null,
      referrer_url: body.marketing?.referrerUrl || null,
      landing_page_url: body.marketing?.landingPageUrl || null,
      signup_trigger_source: body.marketing?.signupTriggerSource || 'direct',
      user_agent: geo.userAgent,
      device_type: geo.deviceType,
      browser_language: body.marketing?.browserLanguage || null,
      screen_resolution: body.marketing?.screenResolution || null,
      client_timezone: body.marketing?.clientTimezone || null,
    });

    if (geoErr) {
      console.error('[api/trial-signup] Insert telemetry failed:', geoErr);
    }

    // 3. Insert Immutable Regulatory Compliance Consent Audit Rows
    const pageUrl = body.marketing?.landingPageUrl || 'https://www.servton.com';
    const consentRows: Array<{
      trial_signup_id: string;
      work_email: string;
      phone_e164: string;
      consent_type: string;
      granted: boolean;
      policy_version: string;
      consent_text_snapshot: string;
      ip_address: string | null;
      user_agent: string;
      page_url: string;
    }> = [
      {
        trial_signup_id: createdTrial.id,
        work_email: workEmail,
        phone_e164: phoneE164,
        consent_type: 'terms_and_privacy',
        granted: true,
        policy_version: POLICY_VERSION,
        consent_text_snapshot: CONSENT_SNAPSHOTS.terms_and_privacy,
        ip_address: geo.ipAddress,
        user_agent: geo.userAgent,
        page_url: pageUrl,
      },
      {
        trial_signup_id: createdTrial.id,
        work_email: workEmail,
        phone_e164: phoneE164,
        consent_type: 'tcpa_a2p_sms',
        granted: Boolean(body.consents?.tcpaSmsOptIn),
        policy_version: POLICY_VERSION,
        consent_text_snapshot: CONSENT_SNAPSHOTS.tcpa_a2p_sms,
        ip_address: geo.ipAddress,
        user_agent: geo.userAgent,
        page_url: pageUrl,
      },
      {
        trial_signup_id: createdTrial.id,
        work_email: workEmail,
        phone_e164: phoneE164,
        consent_type: 'marketing_email',
        granted: Boolean(body.consents?.marketingEmailOptIn),
        policy_version: POLICY_VERSION,
        consent_text_snapshot: CONSENT_SNAPSHOTS.marketing_email,
        ip_address: geo.ipAddress,
        user_agent: geo.userAgent,
        page_url: pageUrl,
      },
    ];

    if (hasBrowserGps || body.consents?.browserGeolocationGranted) {
      consentRows.push({
        trial_signup_id: createdTrial.id,
        work_email: workEmail,
        phone_e164: phoneE164,
        consent_type: 'browser_geolocation',
        granted: true,
        policy_version: POLICY_VERSION,
        consent_text_snapshot: CONSENT_SNAPSHOTS.browser_geolocation,
        ip_address: geo.ipAddress,
        user_agent: geo.userAgent,
        page_url: pageUrl,
      });
    }

    const { error: consentErr } = await supabase
      .from('compliance_consent_logs')
      .insert(consentRows);
    if (consentErr) {
      console.error('[api/trial-signup] Insert compliance_consent_logs failed:', consentErr);
    }

    // 4. Record Initial Auto-Login Event
    await supabase.from('login_events').insert({
      trial_signup_id: createdTrial.id,
      email_attempted: workEmail,
      login_method: 'signup_auto_login',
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

    return jsonResponse(
      {
        status: 'ok',
        trial: {
          ...createdTrial,
          daysRemaining: 14,
          creditCardRequired: false,
          detectedGeo: {
            city: geo.geoCity,
            region: geo.geoRegion,
            country: geo.geoCountry,
          },
        },
      },
      201
    );
  } catch (err) {
    console.error('[api/trial-signup] Unexpected error:', err);
    return jsonResponse({ error: 'Unexpected server error creating your trial.' }, 500);
  }
}
