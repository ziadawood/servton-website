export interface MarketingTelemetry {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
  gclid: string | null;
  fbclid: string | null;
  msclkid: string | null;
  referrerUrl: string | null;
  landingPageUrl: string | null;
  signupTriggerSource: string;
  browserLanguage: string | null;
  screenResolution: string | null;
  clientTimezone: string | null;
}

export interface BrowserGpsFix {
  latitude: number;
  longitude: number;
  accuracyMeters: number;
}

export interface GeoContextResponse {
  city: string | null;
  region: string | null;
  country: string | null;
  postalCode: string | null;
  timezone: string | null;
  deviceType: string;
  isDfwLaunchMarket: boolean;
}

const STORAGE_KEY = 'servton_first_touch_attribution_v1';

export function captureInitialAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const snapshot = {
      utmSource: params.get('utm_source'),
      utmMedium: params.get('utm_medium'),
      utmCampaign: params.get('utm_campaign'),
      utmTerm: params.get('utm_term'),
      utmContent: params.get('utm_content'),
      gclid: params.get('gclid'),
      fbclid: params.get('fbclid'),
      msclkid: params.get('msclkid'),
      referrerUrl: document.referrer || null,
      landingPageUrl: window.location.href,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage restrictions in private browsing
  }
}

export function getMarketingTelemetry(triggerSource: string): MarketingTelemetry {
  let saved: Record<string, string | null> = {};
  if (typeof window !== 'undefined') {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw) as Record<string, string | null>;
    } catch {
      saved = {};
    }
  }

  let clientTimezone: string | null = null;
  try {
    clientTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    clientTimezone = null;
  }

  return {
    utmSource: saved.utmSource ?? null,
    utmMedium: saved.utmMedium ?? null,
    utmCampaign: saved.utmCampaign ?? null,
    utmTerm: saved.utmTerm ?? null,
    utmContent: saved.utmContent ?? null,
    gclid: saved.gclid ?? null,
    fbclid: saved.fbclid ?? null,
    msclkid: saved.msclkid ?? null,
    referrerUrl: saved.referrerUrl ?? (typeof document !== 'undefined' ? document.referrer || null : null),
    landingPageUrl:
      saved.landingPageUrl ?? (typeof window !== 'undefined' ? window.location.href : null),
    signupTriggerSource: triggerSource,
    browserLanguage: typeof navigator !== 'undefined' ? navigator.language || null : null,
    screenResolution:
      typeof window !== 'undefined' && window.screen
        ? `${window.screen.width}x${window.screen.height}`
        : null,
    clientTimezone,
  };
}

export async function fetchGeoContext(): Promise<GeoContextResponse | null> {
  try {
    const res = await fetch('/api/geo-context', { method: 'GET' });
    if (!res.ok) return null;
    return (await res.json()) as GeoContextResponse;
  } catch {
    return null;
  }
}

export function requestBrowserGps(): Promise<BrowserGpsFix> {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser.'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({
          latitude: Number(pos.coords.latitude.toFixed(6)),
          longitude: Number(pos.coords.longitude.toFixed(6)),
          accuracyMeters: Math.round(pos.coords.accuracy),
        });
      },
      (err) => {
        reject(new Error(err.message || 'Location permission denied.'));
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
  });
}
