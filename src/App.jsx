import React, { useState } from "react";
import "./App.css";

function App() {
  const [location, setLocation] = useState(""); // şehir, ilçe, ülke vs.
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!location) {
      setError("Lütfen bir konum giriniz.");
      setWeather(null);
      return;
    }

    try {
      const apiKey = "f391124475b843c9b54123024251008"; // WeatherAPI’den aldığın anahtarı buraya yaz
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(
          location
        )}&lang=tr`
      );

      if (!response.ok) {
        throw new Error("Konum bulunamadı veya API hatası.");
      }

      const data = await response.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setWeather(null);
      setError(err.message);
    }
  };

  return (
    <div className="App">
      <h1>Hava Durumu Uygulaması</h1>
      <div className="form">
        <input
          type="text"
          placeholder="Şehir, İlçe veya Ülke giriniz"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button onClick={fetchWeather}>Hava Durumunu Getir</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-box">
          <h2>
            {weather.location.name}, {weather.location.region},{" "}
            {weather.location.country}
          </h2>
          <p>🌡️ Sıcaklık: {weather.current.temp_c}°C</p>
          <p>🌥️ Hava: {weather.current.condition.text}</p>
          <p>💧 Nem: {weather.current.humidity}%</p>
          <p>💨 Rüzgar: {weather.current.wind_kph} km/sa</p>
        </div>
      )}
    </div>
  );
}

export default App;
