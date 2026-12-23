import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export const POLICY_VERSION = '2026-12-v1';

export const CONSENT_SNAPSHOTS = {
  terms_and_privacy:
    'I agree to the Servton Terms of Service and Privacy Policy (v2026-12-v1), including collection of IP address, approximate geolocation, and device telemetry for account security, fraud prevention, and service analytics.',
  tcpa_a2p_sms:
    'I consent to receive automated onboarding, missed-call demo, and transactional SMS/RCS messages from Servton at the phone number provided. Consent is not a condition of purchase. Message & data rates may apply. Reply STOP to opt out or HELP for help.',
  marketing_email:
    'I agree to receive Servton product tips, Dallas-Fort Worth trade launch updates, and promotional offers by email. I can unsubscribe at any time.',
  browser_geolocation:
    'I granted one-time browser GPS location access to auto-fill my business city, state, and service area.',
} as const;

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'guerrillamail.com',
  'guerrillamail.net',
  '10minutemail.com',
  'tempmail.com',
  'temp-mail.org',
  'yopmail.com',
  'sharklasers.com',
  'throwawaymail.com',
  'getnada.com',
  'trashmail.com',
  'fakeinbox.com',
  'dispostable.com',
  'mintemail.com',
]);

const DFW_CITIES = new Set([
  'dallas',
  'fort worth',
  'plano',
  'frisco',
  'arlington',
  'irving',
  'mckinney',
  'richardson',
  'garland',
  'carrollton',
  'grapevine',
  'denton',
  'mesquite',
  'grand prairie',
  'lewisville',
  'allen',
  'flower mound',
  'southlake',
  'keller',
  'mansfield',
  'euless',
  'bedford',
  'hurst',
  'coppell',
  'rockwall',
  'waxahachie',
  'the colony',
  'addison',
  'farmers branch',
  'rowlett',
  'wylie',
  'burleson',
  'weatherford',
  'celina',
  'prosper',
  'colleyville',
  'trophy club',
  'roanoke',
  'desoto',
  'cedar hill',
  'duncanville',
  'lancaster',
]);

const DFW_ZIP_PREFIXES = ['750', '751', '752', '753', '760', '761', '762'];

const INDUSTRY_AVG_TICKET: Record<string, number> = {
  Plumbing: 340,
  HVAC: 460,
  'Construction & General Contracting': 1450,
  Electrical: 380,
  Roofing: 1250,
  'Auto Repair': 410,
  Landscaping: 320,
  Cleaning: 210,
  'Salon & Barber': 145,
  'Med Spa': 390,
  'Clinic & Wellness': 190,
  Other: 300,
};

export interface ExtractedGeoIp {
  ipAddress: string | null;
  ipHash: string | null;
  geoCountry: string | null;
  geoRegion: string | null;
  geoCity: string | null;
  geoPostalCode: string | null;
  geoLatitude: number | null;
  geoLongitude: number | null;
  geoTimezone: string | null;
  userAgent: string;
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return null;
  }
  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function getSupabasePublicAuth(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return null;
  }
  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function safeDecode(val: string | null): string | null {
  if (!val) return null;
  try {
    return decodeURIComponent(val).trim() || null;
  } catch {
    return val.trim() || null;
  }
}

function parseNum(val: string | null): number | null {
  if (!val) return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : null;
}

export function extractGeoAndIp(request: Request): ExtractedGeoIp {
  const h = request.headers;
  const forwardedFor = h.get('x-forwarded-for');
  const rawIp =
    forwardedFor?.split(',')[0]?.trim() ||
    h.get('x-real-ip')?.trim() ||
    h.get('cf-connecting-ip')?.trim() ||
    null;

  // Validate basic IPv4/IPv6 shape for Postgres inet column safety
  const ipAddress =
    rawIp && /^[0-9a-fA-F:.]+$/.test(rawIp) && rawIp.length <= 45 ? rawIp : null;

  const salt = process.env.IP_HASH_SALT || 'servton-dfw-2026-default-salt';
  const ipHash = ipAddress
    ? crypto.createHash('sha256').update(`${salt}:${ipAddress}`).digest('hex')
    : null;

  const userAgent = (h.get('user-agent') || 'unknown').slice(0, 500);
  const uaLower = userAgent.toLowerCase();
  const deviceType: 'mobile' | 'tablet' | 'desktop' =
    /ipad|tablet|playbook|silk/.test(uaLower)
      ? 'tablet'
      : /mobile|iphone|ipod|android|blackberry|opera mini|iemobile/.test(uaLower)
      ? 'mobile'
      : 'desktop';

  return {
    ipAddress,
    ipHash,
    geoCountry: safeDecode(h.get('x-vercel-ip-country')),
    geoRegion: safeDecode(h.get('x-vercel-ip-country-region')),
    geoCity: safeDecode(h.get('x-vercel-ip-city')),
    geoPostalCode: safeDecode(h.get('x-vercel-ip-postal-code')),
    geoLatitude: parseNum(h.get('x-vercel-ip-latitude')),
    geoLongitude: parseNum(h.get('x-vercel-ip-longitude')),
    geoTimezone: safeDecode(h.get('x-vercel-ip-timezone')),
    userAgent,
    deviceType,
  };
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const storedBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export function normalizeUsPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
  if (digits.length >= 10) return `+${digits}`;
  return raw.trim();
}

export function generateWorkspaceSlug(businessName: string): string {
  const base = businessName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36);
  const suffix = crypto.randomBytes(2).toString('hex');
  return `${base || 'servton-pro'}-${suffix}`;
}

export function isDfwLaunchMarket(
  city?: string | null,
  state?: string | null,
  zip?: string | null,
  ipCity?: string | null
): boolean {
  const normalizedCity = (city || '').toLowerCase().trim();
  const normalizedIpCity = (ipCity || '').toLowerCase().trim();
  const normalizedZip = (zip || '').replace(/\D/g, '');
  const normalizedState = (state || '').toUpperCase().trim();

  if (DFW_ZIP_PREFIXES.some((prefix) => normalizedZip.startsWith(prefix))) {
    return true;
  }
  if (
    (!normalizedState || normalizedState === 'TX' || normalizedState === 'TEXAS') &&
    (DFW_CITIES.has(normalizedCity) || DFW_CITIES.has(normalizedIpCity))
  ) {
    return true;
  }
  return false;
}

export function computeEstimatedMonthlyRecovery(
  industry: string,
  missedCallsPerWeek: number
): number {
  const ticket = INDUSTRY_AVG_TICKET[industry] ?? 300;
  const weeklyRecovered = missedCallsPerWeek * 0.6 * ticket;
  return Math.round(weeklyRecovered * 4.33);
}

export function computeIcpLeadScore(params: {
  industry: string;
  isDfw: boolean;
  teamSize: string;
  missedCallsPerWeek: number;
  currentSoftware: string;
  selectedPlan: string;
  tcpaOptIn: boolean;
}): number {
  let score = 35;

  // High-value trade ICP fit
  if (
    [
      'Plumbing',
      'HVAC',
      'Construction & General Contracting',
      'Electrical',
      'Roofing',
      'Med Spa',
    ].includes(params.industry)
  ) {
    score += 20;
  } else {
    score += 12;
  }

  // Dallas-Fort Worth primary launch market boost
  if (params.isDfw) score += 15;

  // Crew / team size fit
  if (params.teamSize === '2-5' || params.teamSize === '6-15') score += 12;
  else if (params.teamSize === '16+') score += 10;
  else score += 6;

  // Pain urgency (missed call volume)
  if (params.missedCallsPerWeek >= 8) score += 12;
  else if (params.missedCallsPerWeek >= 4) score += 8;
  else score += 4;

  // Competitor displacement or Pro tier intent
  if (['housecall_pro', 'jobber', 'servicetitan', 'gohighlevel'].includes(params.currentSoftware)) {
    score += 5;
  }
  if (params.selectedPlan === 'pro') score += 5;
  if (params.tcpaOptIn) score += 3;

  return Math.min(100, Math.max(0, score));
}

export function computeAbuseRisk(params: {
  email: string;
  recentSameIpSignups: number;
  duplicatePhoneCount: number;
}): { score: number; flags: string[] } {
  let score = 0;
  const flags: string[] = [];

  const domain = params.email.split('@')[1]?.toLowerCase() || '';
  if (DISPOSABLE_DOMAINS.has(domain)) {
    score += 75;
    flags.push('disposable_email_domain');
  }
  if (params.recentSameIpSignups >= 3) {
    score += 45;
    flags.push('high_ip_velocity_24h');
  } else if (params.recentSameIpSignups >= 1) {
    score += 15;
    flags.push('repeat_ip_24h');
  }
  if (params.duplicatePhoneCount > 0) {
    score += 35;
    flags.push('duplicate_phone_number');
  }

  return { score: Math.min(100, score), flags };
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
