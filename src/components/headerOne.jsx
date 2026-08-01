"use client";

// components/HeaderOne.js
import React, { useState, useEffect } from "react";
import { apiGetPublicActiveCities } from "../helper/api";
import { useCity } from "../context/CityContext";
import { MapPin, ChevronDown } from "lucide-react";

const HeaderOne = () => {
  const [loadingCities, setLoadingCities] = useState(true);
  const [error, setError] = useState(null);
  const startupTaskRef = React.useRef(null);

  const { selectedCity, cities, updateCity, updateCitiesList } = useCity();

  useEffect(() => {
    const startFetch = () => fetchCities();
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      startupTaskRef.current = window.requestIdleCallback(startFetch, {
        timeout: 1200,
      });
    } else {
      startupTaskRef.current = window.setTimeout(startFetch, 150);
    }

    return () => {
      if (startupTaskRef.current) {
        if (typeof window !== "undefined" && "cancelIdleCallback" in window) {
          window.cancelIdleCallback(startupTaskRef.current);
        } else {
          clearTimeout(startupTaskRef.current);
        }
      }
    };
  }, []);

  const fetchCities = async () => {
    try {
      setLoadingCities(true);
      setError(null);
      const response = await apiGetPublicActiveCities();

      let citiesArray = [];

      if (response.data && Array.isArray(response.data.data)) {
        citiesArray = response.data.data;
      } else if (Array.isArray(response.data)) {
        citiesArray = response.data;
      }

      const activeCities = citiesArray.filter((city) => {
        if (!city || typeof city !== "object") return false;
        const hasValidId = city._id || city.id;
        const hasValidName = city.cityName || city.name;
        return hasValidId && hasValidName;
      });

      updateCitiesList(activeCities);

      if (!selectedCity && activeCities.length > 0) {
        updateCity(activeCities[0]);
      }
    } catch (error) {
      console.error("Error fetching cities:", error);
      setError("Failed to load cities. Please refresh the page.");
      updateCitiesList([]);
    } finally {
      setLoadingCities(false);
    }
  };

  const handleCityChange = (e) => {
    const newCityId = e.target.value;
    const city = cities.find((c) => (c._id || c.id) === newCityId);

    if (!city) return;

    updateCity(city);
  };

  const getCityDisplayName = (city) => {
    if (!city) return "Unknown City";
    return city.cityName || city.name || "Unnamed City";
  };

  return (
    <div className="bg-white text-gray-700 py-2 px-4 border-b border-gray-200">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
        <p className="text-xs sm:text-sm font-medium text-gray-500">
          Discover India's Ultimate Event Planning Platform
        </p>

        <div className="relative">
          {loadingCities ? (
            <div className="border border-gray-200 rounded-full px-4 py-1 text-sm bg-gray-50 text-gray-400 min-w-[160px] text-center">
              Loading cities...
            </div>
          ) : error ? (
            <div className="border border-red-200 rounded-full px-4 py-1 text-sm bg-red-50 text-red-600 min-w-[160px] text-center">
              {error}
              <button
                onClick={fetchCities}
                className="ml-2 text-[#DF0E77] hover:underline"
              >
                Retry
              </button>
            </div>
          ) : cities.length === 0 ? (
            <div className="border border-yellow-200 rounded-full px-4 py-1 text-sm bg-yellow-50 text-yellow-700 min-w-[160px] text-center">
              No cities available
            </div>
          ) : (
            <div className="relative flex items-center border border-gray-200 rounded-full pl-3 pr-2 py-1 bg-gray-50 hover:border-gray-300 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-gray-500 mr-1.5 flex-shrink-0" />
              <select
                className="appearance-none bg-transparent text-gray-800 text-sm min-w-[130px] pr-5 focus:outline-none cursor-pointer"
                value={selectedCity ? selectedCity._id || selectedCity.id : ""}
                onChange={handleCityChange}
                title="Select your city"
              >
                <option value="">Select a City</option>
                {cities.map((city) => {
                  const cityId = city._id || city.id;
                  const cityName = getCityDisplayName(city);

                  return (
                    <option key={cityId} value={cityId}>
                      {cityName}
                    </option>
                  );
                })}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeaderOne;