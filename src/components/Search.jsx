import { useState } from "react";

export default function Search({ onWeatherData }) {
  const [city, setCity] = useState("");

  const apiKey = import.meta.env.VITE_API_KEY;  
  const fetchWeather = async () => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      if (!res.ok) throw new Error("City not found");
      const data = await res.json();
      onWeatherData(data);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 w-full max-w-md space-y-4 shadow-lg">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={fetchWeather}
        className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition"
      >
        Get Weather
      </button>
    </div>
  );
}