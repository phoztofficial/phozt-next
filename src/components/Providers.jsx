"use client";

import React, { memo } from "react";
import dynamic from "next/dynamic";

import { CityProvider } from "@/context/CityContext";
import { SlugProvider } from "@/context/SlugContext";

import "react-toastify/dist/ReactToastify.css";

// Lazy-load ToastContainer so it doesn't affect the initial bundle
const ToastContainer = dynamic(
  () =>
    import("react-toastify").then((mod) => ({
      default: mod.ToastContainer,
    })),
  {
    ssr: false,
  }
);

function Providers({
  children,
  initialCity = null,
}) {
  return (
    <CityProvider initialCity={initialCity}>
      <SlugProvider>
        {children}

        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
          pauseOnFocusLoss={false}
          draggable
          draggablePercent={50}
          limit={3}
          theme="light"
        />
      </SlugProvider>
    </CityProvider>
  );
}

export default memo(Providers);