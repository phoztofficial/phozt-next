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

import { apiDetectUserCity, apiSearchCities } from "@/helper/api";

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

/**
 * Resolves a city that only has a `cityName` (no `_id`) against
 * the actual City collection, so it can be matched later against
 * cityLinks[].cityId (e.g. in ServicePackages' getPackageSlug).
 *
 * This matters specifically for cities detected via the ipapi.co
 * IP-geolocation fallback below, which only ever returns a name —
 * without this resolution step, anyone whose city was auto-detected
 * (rather than manually picked from the dropdown) would never match
 * an admin-saved city-specific URL, even if one exists for their city.
 */
async function resolveCityId(city) {
  if (!city?.cityName || city._id || city.isGeneric) {
    return city;
  }

  try {
    const response = await apiSearchCities(city.cityName);

    const matches =
      response?.data?.data ||
      response?.data ||
      [];

    if (!Array.isArray(matches) || matches.length === 0) {
      return city;
    }

    const targetName = city.cityName.toLowerCase().trim();

    const exactMatch =
      matches.find(
        (c) =>
          (c?.cityName || c?.name || "")
            .toLowerCase()
            .trim() === targetName
      ) || matches[0];

    const resolved = normalizeCityData(exactMatch);

    return resolved?._id
      ? { ...city, ...resolved }
      : city;
  } catch {
    // If the lookup fails, fall back to the name-only city rather
    // than blocking city detection entirely.
    return city;
  }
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

            // Cached city might predate this _id-resolution fix
            // (e.g. saved before this change shipped) — resolve
            // it in the background so old cached data self-heals.
            const resolved =
              await resolveCityId(parsed);

            if (
              active &&
              resolved?._id !== parsed?._id
            ) {
              setSelectedCity(resolved);

              localStorage.setItem(
                "selectedCityData",
                JSON.stringify(resolved)
              );
            }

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

        // Resolve a real _id for this city (matters most for the
        // ipapi.co fallback path above, which never returns one)
        // before it's stored/used anywhere else in the app.
        const resolvedCity =
          await resolveCityId(
            city || DEFAULT_CITY
          );

        if (!active) return;

        setSelectedCity(resolvedCity);

        localStorage.setItem(
          "selectedCityData",
          JSON.stringify(resolvedCity)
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