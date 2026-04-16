import { useState } from "react";
import { useWeather } from "./useWeather";

export const App = () => {
  const { weather, loading, error, cityName, fetchWeather } = useWeather();

  const [city, setCity] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (city) fetchWeather(city);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4">
      <div className="flex flex-col items-center">
        {loading && <p className="text-center mb-2">読み込み中</p>}
        {error && <p className="text-center mb-2 text-red-600">{error}</p>}
        {weather && (
          <div className="w-64">
            <p>日時:{weather.current.time}</p>
            <p>都市名:{cityName}</p>
            <p>気温:{weather.current.temperature_2m}℃</p>
          </div>
        )}
        <form
          onSubmit={handleSubmit}
          className="flex justify-center w-64 gap-4 m-4"
        >
          <input
            type="text"
            placeholder="　例：tokyo"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border-2 border-blue-500 rounded"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            検索
          </button>
        </form>
      </div>
    </div>
  );
};
