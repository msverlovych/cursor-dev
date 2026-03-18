/**
 * Open-Meteo API response types (current weather).
 * @see https://open-meteo.com/en/docs
 */

export interface OpenMeteoCurrent {
  temperature_2m: number;
  relative_humidity_2m: number;
  weather_code: number;
  wind_speed_10m: number;
  precipitation: number;
  time: string;
}

export interface OpenMeteoResponse {
  latitude: number;
  longitude: number;
  current: OpenMeteoCurrent;
  timezone: string;
}

export interface TodayWeather {
  temperature: number;
  humidity: number;
  weatherCode: number;
  windSpeed: number;
  precipitation: number;
  timezone: string;
  fetchedAt: string;
}

/** WMO weather codes: 0 = clear, 1–3 = clear/cloudy, 45–48 = fog, 51–67 = drizzle/rain, 80+ = rain showers, 95+ = thunderstorm */
export function isSunnyWeather(weatherCode: number): boolean {
  return weatherCode === 0 || weatherCode === 1;
}
