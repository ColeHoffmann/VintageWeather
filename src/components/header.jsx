import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-[#0b1650] px-8 py-6 text-lg border-b-4 border-[#1e2e8a] text-white">
      <div className="flex items-center space-x-4">
        <img src="/choff-logo.png" alt="Logo" className="h-16" />
      </div>
      <h1 className="text-4xl tracking-wide uppercase font-Star3000Large text-yellow-300 drop-shadow">
        Local Extended Forecast
      </h1>
      <div className="text-right text-xl">
        {new Date().toLocaleDateString()} <br />
        {new Date().toLocaleTimeString()}
      </div>
    </header>
  );
}
