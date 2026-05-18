import { useState } from "react";
import "./App.css";

function App() {
  const [weather, setweather] = useState();
  const [city, setcity] = useState("");
  const fetchweather = async () => {
    const response = await fetch(
      `http://api.weatherapi.com/v1/forecast.json?key=a55e230ef20d44a28fb110521261205&q=${city}&days=5&aqi=no&alerts=no`,
    );

    const data = await response.json();
    setweather(data);
  };

  return (
    <>
      <input
        type="text"
        value={city}
        placeholder="Enter a city name"
        onChange={(e) => setcity(e.target.value)}
      ></input>
      <h1>{weather?.location.name}</h1>
      <h2>Temprature: {weather?.current.temp_c} C </h2>
      <h2>
        Condition: <img src={weather?.current.condition.icon} />
        {weather?.current.condition.text}
      </h2>
      <button type="button" onClick={fetchweather}>
        {" "}
        Show Weather
      </button>
    </>
  );
}

export default App;
