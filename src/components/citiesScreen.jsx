import React, { useEffect, useRef, useState } from "react";
import { getGif } from "../utils/getGif";

export default function CitiesScreen({ weatherData, savedOffset = 0, setSavedOffset = () => {} }) {
  const containerRef = useRef(null);
  const [rowHeight, setRowHeight] = useState(0);
  const [offset, setOffset] = useState(savedOffset);

  if (!weatherData || weatherData.length === 0) {
    return <div className="text-white p-4">Loading cities...</div>;
  }

  const visibleCount = 4;
  const gap = 20; // pixels between rows
  const loopedData = [...weatherData, ...weatherData];

  // Measure first row height dynamically
  useEffect(() => {
    if (containerRef.current && containerRef.current.children.length > 0) {
      const firstChild = containerRef.current.children[0];
      setRowHeight(firstChild.offsetHeight + gap);
    }
  }, [weatherData]);

  // Continuous vertical scrolling
  useEffect(() => {
    let animationFrame;
    let lastTime = performance.now();
    const speed = 30; // pixels per second

    const animate = (time) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      setOffset((prev) => {
        let next = prev + speed * delta;
        const totalHeight = rowHeight * weatherData.length;
        if (next >= totalHeight) next -= totalHeight;
        setSavedOffset(next);
        return next;
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [rowHeight, weatherData, setSavedOffset]);

return (
  <div className="flex-1 flex flex-col items-center justify-center w-full">
    {/* Blue container */}
    <div
      className="w-[90%] flex-1 mt-8 mb-8 flex flex-col overflow-hidden rounded-xl shadow-xl p-6"
      style={{
            background: `linear-gradient(to top, #1e2e8a 0%, #2b449e 70%, #d8e3fcff 100%)`,
      }}
    >
      {/* Scrolling city list */}
      <div
        ref={containerRef}
        className="flex flex-col"
        style={{
          transform: `translateY(-${offset}px)`,
          transition: "transform 0.05s linear",
          gap: "50px", // vertical spacing between rows
        }}
      >
        {loopedData.map((w, index) => (
          <div
            key={`${w.location.name}-${index}`}
            className="flex items-center justify-between text-white px-6 py-6"
            style={{ minHeight: "120px" }} // extra vertical space
          >
            {/* City Name */}
            <div className="text-5xl md:text-6xl font-Star3000 flex-1 text-yellow-300">
              {w.location.name}
            </div>

            {/* Weather Icon */}
            <img
              src={getGif(w)}
              alt="Weather icon"
              className="w-24 h-24 mx-12" // more horizontal spacing
            />

            {/* Low / High */}
            <div className="flex flex-col items-end text-2xl font-Star3000Small space-y-2">
              <span>
                Lo{" "}
                {w.forecast?.forecastday?.[0]?.day?.mintemp_f ??
                  Math.round(w.current.temp_f)}
                °F
              </span>
              <span>
                Hi{" "}
                {w.forecast?.forecastday?.[0]?.day?.maxtemp_f ??
                  Math.round(w.current.temp_f)}
                °F
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

}
