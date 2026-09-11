"use client";

import React, { useEffect, useState } from "react";

const CITIES = [
  "Durban",
  "Johannesburg",
  "Cape Town",
  "Pretoria",
  "Gqeberha (Port Elizabeth)",
  "Bloemfontein",
  "Polokwane",
  "Nelspruit (Mbombela)",
  "Pietermaritzburg",
  "East London",
];

export default function LocationBanner() {
  const [locationName, setLocationName] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showSelector, setShowSelector] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mzansi_user_location");
    if (saved) {
      setLocationName(saved);
    } else {
      setLocationName("Durban"); // Default to city Durban instead of suburb
    }
  }, []);

  const selectCity = (city: string) => {
    setLocationName(city);
    localStorage.setItem("mzansi_user_location", city);
    setShowSelector(false);
  };

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setShowSelector(true);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`
          );
          const data = await res.json();
          // Extract city/town over suburb/neighborhood
          const city =
            data.address?.city ||
            data.address?.town ||
            data.address?.municipality ||
            data.address?.state_district ||
            "Durban";
          setLocationName(city);
          localStorage.setItem("mzansi_user_location", city);
        } catch {
          setLocationName("Durban");
          localStorage.setItem("mzansi_user_location", "Durban");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        setShowSelector(true);
      }
    );
  };

  if (dismissed) return null;

  return (
    <>
      <div className="bg-emerald-900 text-white px-4 py-2 text-xs sm:text-sm font-medium border-b border-emerald-800">
        <div className="container max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-base">📍</span>
            <span>
              Showing businesses in <strong className="underline decoration-emerald-400 font-bold">{locationName || "Durban"}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSelector(true)}
              className="bg-emerald-800 hover:bg-emerald-700 text-emerald-100 px-2.5 py-0.5 rounded text-xs font-semibold border border-emerald-700 transition-all"
            >
              Change City ▾
            </button>
            <button
              onClick={requestLocation}
              disabled={loading}
              className="text-emerald-300 hover:text-white text-xs underline"
            >
              {loading ? "Locating..." : "Auto Detect"}
            </button>
            <button
              onClick={() => setDismissed(true)}
              className="text-emerald-400 hover:text-white ml-1 text-xs"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      {showSelector && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 text-stone-900 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Select Your City</h3>
              <button onClick={() => setShowSelector(false)} className="text-stone-400 hover:text-stone-700">✕</button>
            </div>
            <p className="text-xs text-stone-500 mb-4">Choose a city to filter local service providers and businesses:</p>
            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
              {CITIES.map((city) => (
                <button
                  key={city}
                  onClick={() => selectCity(city.split(" ")[0])}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    locationName === city.split(" ")[0]
                      ? "bg-emerald-800 text-white font-bold"
                      : "bg-stone-100 hover:bg-emerald-50 text-stone-800"
                  }`}
                >
                  📍 {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
