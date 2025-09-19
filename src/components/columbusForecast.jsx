import React from "react";
import { getGif } from "../utils/getGif";

export default function columbusForecast({ forecast }) {
return (
  <div className="flex justify-center items-center px-8 py-8 w-full h-full gap-4">
    {forecast.forecast.forecastday.map((day) => {
      const weatherForGif = {
        current: {
          condition: day.day.condition,
          is_day: 1,
        },
      };

      return (
        <div
          key={day.date}
          className="rounded-lg border-2 border-white text-center flex-shrink-0 p-6 flex flex-col items-center justify-center"
          style={{
            background: `linear-gradient(to top, #1e2e8a 0%, #2b449e 40%, #466bbf 100%)`,
            width: "18%", // three cards take ~54% total width with gap
            height: "40vh", // fill most vertical space
          }}
        >
          <h3 className="font-Star3000Small text-2xl mb-4">
            {new Date(day.date).toLocaleDateString("en-US", { weekday: "short" })}
          </h3>
          <img
            src={getGif(weatherForGif)}
            alt="Weather icon"
            className="w-24 h-24 mx-auto my-4"
          />
          <p className="text-2xl text-white mt-4">Lo {Math.round(day.day.mintemp_f)}°</p>
          <p className="text-2xl text-white">Hi {Math.round(day.day.maxtemp_f)}°</p>
        </div>
      );
    })}
  </div>
);
}
