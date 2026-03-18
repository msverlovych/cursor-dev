/**
 * Reverse geocoding via OpenStreetMap Nominatim.
 * Data © OpenStreetMap contributors, https://www.openstreetmap.org/copyright
 */

const NOMINATIM_BASE =
  'https://nominatim.openstreetmap.org/reverse?format=json';

export async function reverseGeocode(lat: number, lon: number): Promise<string> {
  const url = `${NOMINATIM_BASE}&lat=${lat}&lon=${lon}&zoom=10`;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'WeatherApp/1.0',
        Accept: 'application/json',
      },
    });
    if (!res.ok) return 'Unknown location';

    const data = (await res.json()) as {
      display_name?: string;
      address?: {
        city?: string;
        town?: string;
        village?: string;
        municipality?: string;
        county?: string;
        state?: string;
        country?: string;
      };
    };

    if (data.display_name && typeof data.display_name === 'string') {
      return data.display_name;
    }
    if (data.address && typeof data.address === 'object') {
      const a = data.address;
      const locality =
        a.city ?? a.town ?? a.village ?? a.municipality ?? a.county ?? a.state;
      const country = a.country;
      if (locality && country) return `${locality}, ${country}`;
      if (locality) return locality;
      if (country) return country;
    }
    return 'Unknown location';
  } catch {
    return 'Unknown location';
  } finally {
    clearTimeout(timeoutId);
  }
}
