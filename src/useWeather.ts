import { useState } from "react";

interface WeatherData {
  current: {
    time: string;
    temperature_2m: number;
  };
}

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [cityName, setCityName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city: string) => {
    setLoading(true);
    setError("");
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`,
      );
      const geoData = await geoRes.json();

      if (!geoData.results)
        return setError("座標データが見つかりませんでした。");

      const { name, latitude, longitude } = geoData.results[0];
      /*name=都市名 latitude=緯度 longitude=経度 */

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m`,
      );
      const weatherData = await weatherRes.json();
      setWeather(weatherData);
      setCityName(name);
    } catch (e) {
      setError("都市が見つかりませんでした。");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return { weather, loading, error, cityName, fetchWeather };
};
