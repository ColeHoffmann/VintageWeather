import React, { useEffect, useState } from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import CitiesScreen from "./components/citiesScreen";
import ColumbusForecast from "./components/ColumbusForecast";

const WEATHER_API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const cities = [
  "New York,NY","Los Angeles,CA","Chicago,IL","Houston,TX","Phoenix,AZ",
  "Philadelphia,PA","San Antonio,TX","San Diego,CA","Dallas,TX","San Jose,CA","Columbus,OH"
];

export default function App() {
  const [weatherData, setWeatherData] = useState([]);
  const [columbusForecast, setColumbusForecast] = useState(null);
  const [activeScreen, setActiveScreen] = useState(0);
  const [citiesOffset, setCitiesOffset] = useState(0); // preserve vertical motion

  // Fetch current weather for all cities
  useEffect(() => {
    const fetchData = async () => {
      const data = await Promise.all(
        cities.map((city) =>
          fetch(
            `https://api.weatherapi.com/v1/current.json?key=${WEATHER_API_KEY}&q=${encodeURIComponent(
              city
            )}`
          ).then((res) => res.json())
        )
      );
      setWeatherData(data);
    };
    fetchData();
  }, []);

  // Fetch extended forecast for Columbus
  useEffect(() => {
    const fetchForecast = async () => {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${WEATHER_API_KEY}&q=Columbus,OH&days=3`
      );
      const data = await res.json();
      setColumbusForecast(data);
    };
    fetchForecast();
  }, []);

  // Switch screens every 10 seconds
  useEffect(() => {
    const interval = setInterval(
      () => setActiveScreen((prev) => (prev + 1) % 2),
      10000
    );
    return () => clearInterval(interval);
  }, []);

return (
    <div className="h-screen flex flex-col font-Star3000 text-yellow-300 overflow-hidden">
      <Header />
      <main className="flex-1 w-full overflow-hidden relative">
        {activeScreen === 0 && weatherData.length > 0 && (
          <div className="flex items-center justify-center h-full w-full">
            <CitiesScreen
              weatherData={weatherData}
              savedOffset={citiesOffset}
              setSavedOffset={setCitiesOffset}
            />
          </div>
        )}
        {activeScreen === 1 && columbusForecast && (
          <div className="flex items-center justify-center h-full w-full">
            <ColumbusForecast forecast={columbusForecast} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}