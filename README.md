# Weather Dashboard

A responsive weather app built with React. Search any city in the world (or use your location) to see the current conditions and a 7-day forecast.

![Weather Dashboard screenshot](docs/screenshot.png)

## Features

- 🔎 **City search with suggestions.** Results appear as you type, with debouncing so the API isn't called on every keystroke.
- 📍 **"My location" button** using the browser Geolocation API
- 🌡️ **Current weather:** temperature, feels-like, humidity and wind
- 📅 **7-day forecast** with highs and lows and chance of rain
- 🔁 **°C / °F toggle**
- 💾 **Remembers your last city and unit** with `localStorage`
- ⏳ **Loading and error states.** Stale requests are cancelled with `AbortController`.
- ♿ **Accessible markup:** labelled inputs, semantic lists and `role="alert"` for errors
- ✅ **Tests** for the API layer and the main screen (Vitest + React Testing Library)

## Tech stack

React 19 · Vite · Vitest · React Testing Library · [Open-Meteo API](https://open-meteo.com/) (free, no API key)

## Getting started

```bash
git clone https://github.com/sandroparuna44/weather-dashboard.git
cd weather-dashboard
npm install
npm run dev      # start the dev server
npm test         # run the tests
npm run build    # production build in dist/
```

## Project structure

```
src/
├── api/weather.js          # API calls and data shaping (pure functions, easy to test)
├── hooks/
│   ├── useWeather.js       # loads the forecast when the city or unit changes
│   └── useLocalStorage.js  # useState that survives page reloads
├── components/
│   ├── SearchBar.jsx       # debounced city search with a results dropdown
│   ├── CurrentWeather.jsx
│   └── Forecast.jsx
├── utils/formatDay.js
└── App.jsx
```

## What I learned

- Keeping API code separate from components so it can be tested on its own
- Writing custom hooks to share logic (`useWeather`, `useLocalStorage`)
- Debouncing input and cancelling outdated requests to avoid race conditions
- Mocking `fetch` in tests
