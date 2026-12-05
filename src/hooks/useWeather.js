import { useEffect, useState } from "react";
import { describeWeatherCode } from "../data/cities";

export function useWeather(city) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const url = new URL(
          "https://api.open-meteo.com/v1/forecast"
        );

        url.search = new URLSearchParams({
          latitude: city.latitude,
          longitude: city.longitude,
          current:
            "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
          timezone: "auto"
        });

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch weather data");
        }

        const data = await response.json();

        setWeather({
          temperature: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          feelsLike: data.current.apparent_temperature,
          wind: data.current.wind_speed_10m,
          condition: describeWeatherCode(
            data.current.weather_code
          )
        });

      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();

  }, [city]);

  return { weather, loading, error };
}