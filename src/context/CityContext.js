// [FRONTEND] src/context/CityContext.js
"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import { apiDetectUserCity } from "@/helper/api";

const CityContext = createContext(null);

const DEFAULT_CITY = {
  cityName: "Your City",
};

const ALL_CITIES = { cityName: "All Cities", isGeneric: true };

function normalizeCityData(data) {
  if (!data) return null;
  if (data.isGeneric) return data;

  if (typeof data === "string") {
    return {
      cityName: data,
    };
  }

  const info = data.cityInfo || data;

  const cityName =
    info.cityName ||
    info.city ||
    info.name;

  const id =
    info._id ||
    info.id ||
    data._id;

  if (!cityName) return null;

  return {
    ...info,
    _id: id,
    cityName,
  };
}

export function useCity() {
  const context = useContext(CityContext);

  if (!context) {
    throw new Error(
      "useCity must be used within CityProvider"
    );
  }

  return context;
}

export function CityProvider({
  children,
  initialCity = null,
}) {
  const [selectedCity, setSelectedCity] =
    useState(
      normalizeCityData(initialCity) ||
        DEFAULT_CITY
    );

  const [loading, setLoading] =
    useState(!initialCity);

  useEffect(() => {
    let active = true;

    async function detectCity() {
      if (initialCity) {
        setLoading(false);
        return;
      }

      try {
        const cached =
          localStorage.getItem(
            "selectedCityData"
          );

        if (cached) {
          const parsed =
            normalizeCityData(
              JSON.parse(cached)
            );

          if (
            parsed?.cityName &&
            active
          ) {
            setSelectedCity(parsed);
            setLoading(false);
            return;
          }
        }

        let city = null;

        try {
          const response =
            await apiDetectUserCity();

          city = normalizeCityData(
            response?.data?.data ||
              response?.data
          );
        } catch {}

        if (!city?.cityName) {
          try {
            const response =
              await fetch(
                "https://ipapi.co/json/",
                {
                  cache: "force-cache",
                }
              );

            const ip =
              await response.json();

            if (ip?.city) {
              city = {
                cityName: ip.city,
                region: ip.region,
                country:
                  ip.country_name,
              };
            }
          } catch {}
        }

        if (!active) return;

        const finalCity =
          city || DEFAULT_CITY;

        setSelectedCity(finalCity);

        localStorage.setItem(
          "selectedCityData",
          JSON.stringify(finalCity)
        );
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    detectCity();

    return () => {
      active = false;
    };
  }, [initialCity]);

  const updateCity =
    useCallback((city) => {
      const normalized =
        city === "all" || city?.isGeneric
          ? ALL_CITIES
          : normalizeCityData(city);

      if (!normalized) return;

      setSelectedCity((prev) => {
        if (
          prev?._id === normalized._id &&
          prev?.cityName ===
            normalized.cityName
        ) {
          return prev;
        }

        localStorage.setItem(
          "selectedCityData",
          JSON.stringify(normalized)
        );

        return normalized;
      });
    }, []);

  const value = useMemo(
    () => ({
      selectedCity,
      loading,
      updateCity,
      mounted: !loading,
    }),
    [
      selectedCity,
      loading,
      updateCity,
    ]
  );

  return (
    <CityContext.Provider
      value={value}
    >
      {children}
    </CityContext.Provider>
  );
}