import { useState } from "react";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [weather, setWeather] = useState(null);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-400 to-blue-700 flex flex-col items-center p-4">
      
      <h1 className="text-white text-3xl font-bold mb-6">Weather App</h1>
      <Search onWeatherData={setWeather} />
      {weather && <WeatherCard data={weather} />}
    </div>
  );
}