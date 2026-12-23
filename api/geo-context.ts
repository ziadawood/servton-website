import { extractGeoAndIp, isDfwLaunchMarket, jsonResponse } from './_lib/servtonBackend.js';

export async function GET(request: Request): Promise<Response> {
  try {
    const geo = extractGeoAndIp(request);
    const isDfw = isDfwLaunchMarket(
      geo.geoCity,
      geo.geoRegion,
      geo.geoPostalCode,
      geo.geoCity
    );

    return jsonResponse({
      city: geo.geoCity,
      region: geo.geoRegion,
      country: geo.geoCountry,
      postalCode: geo.geoPostalCode,
      timezone: geo.geoTimezone,
      deviceType: geo.deviceType,
      isDfwLaunchMarket: isDfw,
    });
  } catch (err) {
    console.error('[api/geo-context] failed:', err);
    return jsonResponse({ error: 'Unable to detect geo context' }, 500);
  }
}
