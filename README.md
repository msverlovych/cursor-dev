# Today's Weather

A minimal single-page weather app built with **React**, **TypeScript**, and **SCSS**. It shows today’s weather only, with an animated background that switches between a sunny and a rainy scene based on the current conditions.

## Features

- **Today’s weather only** — temperature, condition, humidity, wind, precipitation
- **Animated background** — sunny (clear sky, sun, clouds) or rainy (rain animation) depending on the weather
- **No auth** — uses [Open-Meteo](https://open-meteo.com/) (free, no API key)
- **Geolocation** — uses your location when allowed; falls back to Berlin if denied

## Run

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (e.g. `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview   # optional: preview production build
```

## Stack

- **Vite** — build and dev server
- **React 19** + **TypeScript**
- **SCSS** — styles and animations (CSS modules for components)
- **Open-Meteo API** — current weather by latitude/longitude

## Project structure

- `src/components/` — `WeatherBackground`, `TodayWeather`, `WeatherLoading`, `WeatherError`
- `src/hooks/useWeather.ts` — geolocation + fetch
- `src/services/weatherApi.ts` — Open-Meteo client
- `src/types/weather.ts` — types and `isSunnyWeather()` for background logic
- `src/styles/` — SCSS variables and global styles
