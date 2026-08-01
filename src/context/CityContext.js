"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

const CityContext = createContext(null);

export const useCity = () => {
  const context = useContext(CityContext);

  if (!context) {
    throw new Error("useCity must be used within CityProvider");
  }

  return context;
};

export const CityProvider = ({
  children,
  initialCity = null,
}) => {
  // Server and first client render use the same city
  const [selectedCity, setSelectedCity] = useState(initialCity);

  const [cities, setCities] = useState(
    initialCity ? [initialCity] : []
  );

  const [loading, setLoading] = useState(true);

  const [mounted, setMounted] = useState(false);

  // Mark hydration complete
  useEffect(() => {
    setMounted(true);
  }, []);

  // Read localStorage AFTER hydration
  useEffect(() => {
    if (!mounted) return;

    try {
      const saved = localStorage.getItem("selectedCityData");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (
          parsed &&
          parsed._id &&
          parsed._id !== selectedCity?._id
        ) {
          setSelectedCity(parsed);
        }
      }
    } catch (err) {
      console.error("Failed to read city:", err);
    } finally {
      setLoading(false);
    }
  }, [mounted]);

  // Save whenever city changes
  useEffect(() => {
    if (!mounted || !selectedCity) return;

    try {
      localStorage.setItem(
        "selectedCityData",
        JSON.stringify(selectedCity)
      );

      localStorage.setItem(
        "selectedCity",
        selectedCity._id || ""
      );

      localStorage.setItem(
        "selectedCityName",
        selectedCity.cityName || ""
      );
    } catch (err) {
      console.error("Failed to save city:", err);
    }
  }, [mounted, selectedCity]);

  const updateCity = useCallback((city) => {
    setSelectedCity(city);
  }, []);

  const updateCitiesList = useCallback((list) => {
    setCities(list);
  }, []);

  return (
    <CityContext.Provider
      value={{
        selectedCity,
        cities,
        loading,
        mounted,
        updateCity,
        updateCitiesList,
      }}
    >
      {children}
    </CityContext.Provider>
  );
};