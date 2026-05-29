"use client";

import { CityProvider } from "@/context/CityContext";
import { SlugProvider } from "@/context/SlugContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Providers({ children, initialCity = null }) {
  return (
    <CityProvider initialCity={initialCity}>
      <SlugProvider>
        {children}
        <ToastContainer />
      </SlugProvider>
    </CityProvider>
  );
}
