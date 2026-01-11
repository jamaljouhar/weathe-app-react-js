import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const API_KEY = "f5b61ab1ac5441eec8e30d4fc47eefbf";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          getWeatherByCoords(latitude, longitude);
        },
        () => alert("Geolocation blocked")
      );
    }
  }, []);

  const getWeatherByCoords = async (lat, lon) => {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    setWeather(res.data);
  };

  const getWeatherByCity = async () => {
    if (!city) return;
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(res.data);
    } catch {
      alert("City not found");
    }
  };

  if (!weather) return <h2>Loading weather...</h2>;


  const current = weather.list[0];
  const cityName = weather.city.name;
  const country = weather.city.country;

  const daily = weather.list.filter((item) => item.dt_txt.includes("12:00:00"));

  return (
    <div className="app-container">
      <h1 className="title">Weather App 🌦</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeatherByCity}>🔍</button>
      </div>

      <div className="weather-now">
        <h2>
          {cityName}, {country}
        </h2>
        <div className="temp">{Math.round(current.main.temp)}°C</div>
        <img
          src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
          alt=""
        />
        <p>{current.weather[0].description}</p>
      </div>

      {/* 5 DAYS FORECAST */}
      <div className="forecast">
        {daily.map((day) => {
          const date = new Date(day.dt_txt);
          return (
            <div className="day" key={day.dt}>
              <h3>{date.toLocaleDateString("en-US", { weekday: "short" })}</h3>
              <img
                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                alt=""
              />
              <div className="temp-range">
                {Math.round(day.main.temp_min)}° /{" "}
                {Math.round(day.main.temp_max)}°
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
