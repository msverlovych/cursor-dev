import { useWeather } from './hooks/useWeather';
import { isSunnyWeather } from './types/weather';
import { WeatherBackground } from './components/WeatherBackground/WeatherBackground';
import { TodayWeather } from './components/TodayWeather/TodayWeather';
import { WeatherLoading } from './components/WeatherLoading/WeatherLoading';
import { WeatherError } from './components/WeatherError/WeatherError';
import './App.scss';

function App() {
  const { state, retry, locationLabel } = useWeather();

  const isSunny =
    state.status === 'success'
      ? isSunnyWeather(state.data.weatherCode)
      : false;

  return (
    <WeatherBackground isSunny={isSunny}>
      {state.status === 'loading' && <WeatherLoading />}
      {state.status === 'error' && (
        <WeatherError message={state.message} onRetry={retry} />
      )}
      {state.status === 'success' && (
        <TodayWeather
          data={state.data}
          onRetry={retry}
          locationLabel={locationLabel ?? undefined}
        />
      )}
      {state.status === 'idle' && <WeatherLoading />}
    </WeatherBackground>
  );
}

export default App;
