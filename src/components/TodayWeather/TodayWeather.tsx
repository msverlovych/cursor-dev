import type { TodayWeather as TodayWeatherType } from '../../types/weather';
import { isSunnyWeather } from '../../types/weather';
import styles from './TodayWeather.module.scss';

interface TodayWeatherProps {
  data: TodayWeatherType;
  onRetry?: () => void;
  locationLabel?: string | null;
}

function weatherLabel(code: number): string {
  const map: Record<number, string> = {
    0: 'Clear',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime fog',
    51: 'Light drizzle',
    53: 'Drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Rain',
    65: 'Heavy rain',
    66: 'Freezing rain',
    67: 'Freezing heavy rain',
    80: 'Rain showers',
    81: 'Rain showers',
    82: 'Violent rain showers',
    85: 'Snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with hail',
    99: 'Thunderstorm with heavy hail',
  };
  return map[code] ?? 'Unknown';
}

export function TodayWeather({ data, onRetry, locationLabel }: TodayWeatherProps) {
  const sunny = isSunnyWeather(data.weatherCode);

  return (
    <article
      className={`${styles.card} ${sunny ? styles.cardSunny : styles.cardRainy}`}
    >
      <h1 className={styles.title}>Today&apos;s weather</h1>
      {locationLabel?.trim() && (
        <p className={styles.location}>{locationLabel}</p>
      )}
      <div className={styles.main}>
        <span className={styles.temp}>{Math.round(data.temperature)}°</span>
        <span className={styles.condition}>
          {weatherLabel(data.weatherCode)}
        </span>
      </div>
      <dl className={styles.details}>
        <div>
          <dt>Humidity</dt>
          <dd>{data.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{data.windSpeed} km/h</dd>
        </div>
        <div>
          <dt>Precipitation</dt>
          <dd>{data.precipitation} mm</dd>
        </div>
      </dl>
      {onRetry && (
        <button type="button" className={styles.retry} onClick={onRetry}>
          Refresh
        </button>
      )}
    </article>
  );
}
