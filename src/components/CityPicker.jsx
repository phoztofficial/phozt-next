"use client";

import React, { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaChevronDown } from "react-icons/fa";
import { apiGetPublicActiveCities } from "@/helper/api";
import { useCity } from "@/context/CityContext";

export default function CityPicker({ className = "" }) {
  const { selectedCity, loading, updateCity } = useCity();
  const [cities, setCities] = useState([]);

  useEffect(() => {
    apiGetPublicActiveCities()
      .then((res) => res.data?.success && setCities(res.data.data || []))
      .catch((error) => console.error("Error loading cities:", error));
  }, []);

  const current = cities.find((c) => c._id === selectedCity?._id);
  const label = loading ? "Detecting..." : selectedCity?.cityName || "Select city";

  return (
    <div
      className={`relative inline-flex max-w-full items-center gap-2 rounded-full border border-white/50 bg-black/40 px-4 py-2 text-sm text-white backdrop-blur-sm focus-within:border-white ${className}`}
    >
      <FaMapMarkerAlt aria-hidden="true" className="shrink-0 text-[#D2AC73]" />
      <span className="truncate">{label}</span>
      <FaChevronDown aria-hidden="true" size={10} className="shrink-0" />

      <select
        aria-label="Select your city"
        value={current?._id || ""}
        onChange={(e) => updateCity(cities.find((c) => c._id === e.target.value))}
        className="absolute inset-0 h-full w-full cursor-pointer text-black opacity-0"
      >
        <option value="" disabled>Select city</option>
        {cities.map((c) => (
          <option key={c._id} value={c._id}>{c.cityName}</option>
        ))}
      </select>
    </div>
  );
}