// Weather via Open-Meteo (no API key required). Geocodes the saved
// location once and caches the lat/lon in settings so every new tab
// after that is a single lightweight forecast request.

import { getSettings, setSettings } from "../storage.js";

const WEATHER_LABELS = {
  0: "clear",
  1: "mostly clear",
  2: "partly cloudy",
  3: "overcast",
  45: "fog",
  48: "fog",
  51: "drizzle",
  53: "drizzle",
  55: "drizzle",
  61: "rain",
  63: "rain",
  65: "heavy rain",
  71: "snow",
  73: "snow",
  75: "heavy snow",
  80: "rain showers",
  81: "rain showers",
  82: "violent showers",
  95: "thunderstorm",
  96: "thunderstorm",
  99: "thunderstorm",
};

async function geocode(location) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(location)}`;
  const res = await fetch(url);
  const data = await res.json();
  if (!data.results || !data.results.length) return null;
  const { latitude, longitude } = data.results[0];
  return { lat: latitude, lon: longitude };
}

export async function renderWeather(el) {
  const settings = await getSettings();
  const { weather } = settings;

  if (!weather.enabled) {
    el.hidden = true;
    return;
  }

  if (!weather.location) {
    el.textContent = "set a location in settings";
    return;
  }

  try {
    let { lat, lon } = weather;
    if (lat == null || lon == null) {
      const geo = await geocode(weather.location);
      if (!geo) throw new Error("location not found");
      lat = geo.lat;
      lon = geo.lon;
      await setSettings({ weather: { ...weather, lat, lon } });
    }

    const unitParam = weather.unit === "fahrenheit" ? "&temperature_unit=fahrenheit" : "";
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code${unitParam}`;
    const res = await fetch(url);
    const data = await res.json();

    const temp = Math.round(data.current.temperature_2m);
    const label = WEATHER_LABELS[data.current.weather_code] || "weather";
    const unitSign = weather.unit === "fahrenheit" ? "f" : "c";

    el.textContent = `${temp}°${unitSign} ${label} · ${weather.location.toLowerCase()}`;
  } catch (err) {
    el.textContent = "weather unavailable";
  }
}
