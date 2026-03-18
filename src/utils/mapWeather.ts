import type { OpenMeteoResponse, TodayWeather } from '../types/weather';

export function mapToTodayWeather(data: OpenMeteoResponse): TodayWeather {
  const { current, timezone } = data;
  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    weatherCode: current.weather_code,
    windSpeed: current.wind_speed_10m,
    precipitation: current.precipitation,
    timezone,
    fetchedAt: current.time,
  };
}
