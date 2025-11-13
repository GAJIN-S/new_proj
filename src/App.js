import React, { useState } from "react";
import "./App.css"; // for styling

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Mock weather data for testing
  const mockWeatherData = {
    london: {
      name: "London",
      weather: [{ description: "Partly cloudy" }],
      main: { temp: 12, humidity: 65, pressure: 1013 },
      wind: { speed: 4.5 }
    },
    paris: {
      name: "Paris",
      weather: [{ description: "Clear sky" }],
      main: { temp: 14, humidity: 55, pressure: 1015 },
      wind: { speed: 3.2 }
    },
    tokyo: {
      name: "Tokyo",
      weather: [{ description: "Rainy" }],
      main: { temp: 18, humidity: 75, pressure: 1012 },
      wind: { speed: 5.8 }
    },
    newyork: {
      name: "New York",
      weather: [{ description: "Sunny" }],
      main: { temp: 16, humidity: 60, pressure: 1014 },
      wind: { speed: 4.2 }
    },
    sydney: {
      name: "Sydney",
      weather: [{ description: "Mostly sunny" }],
      main: { temp: 24, humidity: 50, pressure: 1018 },
      wind: { speed: 6.1 }
    }
  };

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      const cityKey = city.toLowerCase().replace(/\s+/g, "");
      const data = mockWeatherData[cityKey];

      if (!data) {
        setError(`"${city}" not found. Try: London, Paris, Tokyo, New York, or Sydney`);
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      console.error("Error:", err);
      setError("Failed to fetch weather data: " + err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      getWeather();
    }
  };

  return (
    <div className="app">
      <h1>🌤️ Simple Weather App</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={getWeather} disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && weather.weather && (
        <div className="result">
          <h2>{weather.name}</h2>
          <p className="description">{weather.weather[0]?.description}</p>
          <h3>{weather.main.temp}°C</h3>
          <div className="details">
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind: {weather.wind.speed} m/s</p>
            <p>🔽 Pressure: {weather.main.pressure} hPa</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
