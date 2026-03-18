import type { OpenMeteoResponse } from '../types/weather';
import { mapToTodayWeather } from '../utils/mapWeather';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';
const CURRENT_PARAMS =
  'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,precipitation';

export interface FetchWeatherParams {
  latitude: number;
  longitude: number;
}

export async function fetchWeatherByCoords({
  latitude,
  longitude,
}: FetchWeatherParams): Promise<OpenMeteoResponse> {
  const url = new URL(BASE_URL);
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('current', CURRENT_PARAMS);
  url.searchParams.set('timezone', 'auto');

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Weather API error: ${res.status}`);
  }
  return res.json() as Promise<OpenMeteoResponse>;
}

export async function fetchTodayWeather(params: FetchWeatherParams) {
  const data = await fetchWeatherByCoords(params);
  return mapToTodayWeather(data);
}
