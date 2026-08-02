// File: src/context/CityContext.js
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import { apiDetectUserCity } from "@/helper/api";

const CityContext = createContext(null);

export const useCity = () => {
  const context = useContext(CityContext);

  if (!context) {
    throw new Error("useCity must be used within CityProvider");
  }

  return context;
};

export const CityProvider = ({ children, initialCity = null }) => {
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [loading, setLoading] = useState(true);

  // Normalizes nested backend responses (like { cityInfo: { _id, cityName } })
  const normalizeCityData = (data) => {
    if (!data) return null;

    if (typeof data === "string") {
      return { cityName: data };
    }

    const info = data.cityInfo || data;
    const name = info.cityName || info.city || info.name;
    const id = info._id || info.id || data._id;

    return name ? { ...info, _id: id, cityName: name } : null;
  };

  useEffect(() => {
    const detectCity = async () => {
      try {
        setLoading(true);

        // 1. Check localStorage first
        const savedCity = localStorage.getItem("selectedCityData");

        if (savedCity) {
          try {
            const parsed = JSON.parse(savedCity);
            const normalizedSaved = normalizeCityData(parsed);

            if (normalizedSaved?.cityName) {
              setSelectedCity(normalizedSaved);
              setLoading(false);
              return;
            }
          } catch (err) {
            console.error("Error parsing stored city data:", err);
            localStorage.removeItem("selectedCityData");
          }
        }

        // 2. Call backend auto-detect API
        let city = null;
        try {
          const response = await apiDetectUserCity();
          const rawCity = response?.data?.data || response?.data;
          city = normalizeCityData(rawCity);
        } catch (apiErr) {
          console.warn("Backend city API failed, trying IP fallback...", apiErr);
        }

        // 3. Fallback to public IP geolocation if backend returns null
        if (!city?.cityName) {
          const res = await fetch("https://ipapi.co/json/");
          const ipData = await res.json();

          if (ipData?.city) {
            city = {
              cityName: ipData.city,
              region: ipData.region,
              country: ipData.country_name,
            };
          }
        }

        // 4. Save to state and storage
        if (city?.cityName) {
          setSelectedCity(city);
          localStorage.setItem("selectedCityData", JSON.stringify(city));
        } else {
          setSelectedCity({ cityName: "Your City" });
        }
      } catch (error) {
        console.error("City detection failed:", error);
        setSelectedCity({ cityName: "Your City" });
      } finally {
        setLoading(false);
      }
    };

    detectCity();
  }, []);

  const updateCity = useCallback((city) => {
    const normalized = normalizeCityData(city);
    if (normalized) {
      setSelectedCity(normalized);
      localStorage.setItem("selectedCityData", JSON.stringify(normalized));
    }
  }, []);

  return (
    <CityContext.Provider
      value={{
        selectedCity,
        loading,
        updateCity,
      }}
    >
      {children}
    </CityContext.Provider>
  );
};