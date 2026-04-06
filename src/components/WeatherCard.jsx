export default function WeatherCard({ data }) {
  return (
    <div className="bg-white rounded-xl p-6 mt-6 w-full max-w-md shadow-lg">
      <h2 className="text-xl font-bold text-gray-800">
        {data.name}, {data.sys.country}
      </h2>
      <div className="mt-4 text-3xl font-semibold text-blue-600">
        {Math.round(data.main.temp)}°C
      </div>
      <p className="text-gray-600 capitalize mt-1">
        {data.weather[0].description}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-700">
        <div>
          <span className="font-medium">Humidity:</span>{" "}
          {data.main.humidity}%
        </div>
        <div>
          <span className="font-medium">Wind:</span>{" "}
          {data.wind.speed} m/s
        </div>
      </div>
    </div>
  );
}