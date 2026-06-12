import { useState } from "react";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");

  const fetchWeather = async () => {
    try {
      const response = await fetch(
        `http://api.weatherapi.com/v1/forecast.json?key=a55e230ef20d44a28fb110521261205&q=${city}&days=5&aqi=no&alerts=no`,
      );

      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.log("Error fetching weather:", error);
    }
  };

  return (
    <div className="container">
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={fetchWeather}>Search</button>

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.location.name}, {weather.location.country}
          </h2>

          <img src={weather.current.condition.icon} alt="Weather Icon" />

          <p>
            <strong>Description:</strong> {weather.current.condition.text}
          </p>

          <p>
            <strong>Temperature:</strong> {weather.current.temp_c}°C
          </p>

          <p>
            <strong>Humidity:</strong> {weather.current.humidity}%
          </p>

          <p>
            <strong>Wind Speed:</strong> {weather.current.wind_kph} km/h
          </p>
        </div>
      )}
    </div>
  );
}

export default App;