"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { apiDetectUserCity, apiGetPublicActiveCities } from "@/helper/api";

const CityContext = createContext(null);
const STORAGE_KEY = "selectedCityData";
const DEFAULT_CITY = { cityName: "Your City" };
const ALL_CITIES = { cityName: "All Cities", isGeneric: true };

const ALIASES = {
  bangalore: "bengaluru", mysore: "mysuru", mangalore: "mangaluru",
  bombay: "mumbai", calcutta: "kolkata", madras: "chennai", gurgaon: "gurugram",
};

const normalizeName = (name = "") => {
  const clean = String(name).toLowerCase().replace(/\b(urban|rural|district|city)\b/g, "").trim();
  return ALIASES[clean] || clean;
};

function normalizeCityData(data) {
  if (!data) return null;
  if (data.isGeneric) return data;
  if (typeof data === "string") return { cityName: data };

  const info = data.cityInfo || data;
  const cityName = info.cityName || info.city || info.name;
  if (!cityName) return null;

  return { ...info, _id: info._id || info.id || data._id, cityName };
}

// Matches a detected or saved city to your own city list. Never guesses.
function matchCity(city, list) {
  if (!city || city.isGeneric) return city;
  const names = [city.cityName, ...(city.alternatives || [])].map(normalizeName);

  for (const name of names) {
    const found = list.find((c) => normalizeName(c.cityName) === name);
    if (found) return normalizeCityData(found);
  }
  // Not one of your cities: keep the name, with no id
  return { cityName: city.cityName };
}

const getPosition = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error("Geolocation not supported"));
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000, maximumAge: 600000 });
  });

async function detectFromBrowser() {
  const { coords } = await getPosition();
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${coords.latitude}&longitude=${coords.longitude}&localityLanguage=en`
  );
  if (!res.ok) return null;
  const data = await res.json();
  const names = [
    data.city,
    data.locality,
    ...(data.localityInfo?.administrative || []).map((a) => a.name),
  ].filter(Boolean);

  return names.length ? { cityName: names[0], alternatives: names } : null;
}

// Browser location first, then the two IP-based fallbacks
async function detectCity() {
  const sources = [
    detectFromBrowser,
    async () => {
      const res = await apiDetectUserCity();
      return normalizeCityData(res?.data?.data || res?.data);
    },
    async () => {
      const ip = await (await fetch("https://ipapi.co/json/")).json();
      return ip?.city ? { cityName: ip.city } : null;
    },
  ];

  for (const source of sources) {
    try {
      const city = await source();
      if (city?.cityName) return city;
    } catch {}
  }
  return null;
}

const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
};

const save = (city) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
    // The server can read a cookie, but not localStorage
    document.cookie = `cityId=${city?._id || ""}; path=/; max-age=2592000; SameSite=Lax`;
  } catch {}
};

export function useCity() {
  const context = useContext(CityContext);
  if (!context) throw new Error("useCity must be used within CityProvider");
  return context;
}

export function CityProvider({ children, initialCity = null }) {
  const [selectedCity, setSelectedCity] = useState(normalizeCityData(initialCity) || DEFAULT_CITY);
  const [loading, setLoading] = useState(!initialCity);
  const pickedRef = useRef(false);

  useEffect(() => {
    if (initialCity) {
      setLoading(false);
      return;
    }
    let active = true;

    async function init() {
      let list = [];
      try {
        const res = await apiGetPublicActiveCities();
        if (res.data?.success) list = res.data.data || [];
      } catch {}

      // Only a city the visitor picked themselves is reused
      const saved = readSaved();
      const manual = Boolean(saved?.manual);
      const found = manual ? saved : await detectCity();

      if (!active) return;
      if (!pickedRef.current && found) {
        const city = { ...matchCity(found, list), manual };
        setSelectedCity(city);
        save(city);
      }
      setLoading(false);
    }

    init();
    return () => {
      active = false;
    };
  }, [initialCity]);

  const updateCity = useCallback((city) => {
    const normalized = city === "all" || city?.isGeneric ? ALL_CITIES : normalizeCityData(city);
    if (!normalized) return;

    pickedRef.current = true;
    const next = { ...normalized, manual: true };
    setSelectedCity(next);
    save(next);
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({ selectedCity, loading, updateCity, mounted: !loading }),
    [selectedCity, loading, updateCity]
  );

  return <CityContext.Provider value={value}>{children}</CityContext.Provider>;
}