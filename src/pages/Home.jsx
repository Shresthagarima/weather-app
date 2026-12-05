import { useState } from "react";
import { cities } from "../data/cities";
import { useWeather } from "../hooks/useWeather";

function Home() {
  const [cityName, setCityName] = useState("Kathmandu");

  const city = cities.find(
    (item) => item.name === cityName
  );

  const { weather, loading, error } = useWeather(city);

  return (
    <div>
      <div className="hero">
        <div>
          <h1>Weather Dashboard 🌤</h1>
          <p>Check live weather around the world.</p>
        </div>

        <label>
          Select City:
          <select
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
          >
            {cities.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="weather-panel">
        <h2>{city.name}, {city.country}</h2>

        {loading && <p>Loading weather...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && weather && (
          <>
            <h1 className="temperature">
              {Math.round(weather.temperature)}°C
            </h1>

            <h3>{weather.condition}</h3>

            <div className="metrics">
              <div className="card">
                <h3>💧 Humidity</h3>
                <p>{weather.humidity}%</p>
              </div>

              <div className="card">
                <h3>🌬 Wind Speed</h3>
                <p>{weather.wind} km/h</p>
              </div>

              <div className="card">
                <h3>🌡 Feels Like</h3>
                <p>{weather.feelsLike}°C</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Home;