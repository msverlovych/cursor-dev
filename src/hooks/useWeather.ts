import { useState, useEffect, useCallback } from 'react';
import { fetchTodayWeather } from '../services/weatherApi';
import { reverseGeocode } from '../services/geocodingApi';
import type { TodayWeather } from '../types/weather';

const DEFAULT_LAT = 52.52;
const DEFAULT_LON = 13.41;

type WeatherState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: TodayWeather }
  | { status: 'error'; message: string };

export function useWeather() {
  const [state, setState] = useState<WeatherState>({ status: 'idle' });
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(
    null
  );
  const [locationLabel, setLocationLabel] = useState<string | null>(null);

  const load = useCallback(async (lat: number, lon: number) => {
    setState({ status: 'loading' });
    try {
      const data = await fetchTodayWeather({ latitude: lat, longitude: lon });
      setState({ status: 'success', data });
    } catch (e) {
      setState({
        status: 'error',
        message: e instanceof Error ? e.message : 'Failed to load weather',
      });
    }
  }, []);

  useEffect(() => {
    if (coords) {
      load(coords.lat, coords.lon);
      let cancelled = false;
      reverseGeocode(coords.lat, coords.lon)
        .then((label) => {
          if (!cancelled) setLocationLabel(label || null);
        })
        .catch(() => {
          if (!cancelled) setLocationLabel('Unknown location');
        });
      return () => {
        cancelled = true;
      };
    }

    if (!navigator.geolocation) {
      setCoords({ lat: DEFAULT_LAT, lon: DEFAULT_LON });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
      },
      () => {
        setCoords({ lat: DEFAULT_LAT, lon: DEFAULT_LON });
      },
      { enableHighAccuracy: false, timeout: 5000, maximumAge: 300000 }
    );
  }, [coords, load]);

  const retry = useCallback(() => {
    if (coords) load(coords.lat, coords.lon);
  }, [coords, load]);

  return { state, retry, locationLabel };
}
