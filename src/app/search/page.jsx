"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SearchContent() {
  const params = useSearchParams();

  const service = params.get("service");
  const city = params.get("city");

  return (
    <div className="max-w-7xl mx-auto p-10">
      <h1 className="text-3xl font-bold">
        Search Results
      </h1>

      <p className="mt-4">
        Service: {service || "N/A"}
      </p>

      <p>
        City: {city || "N/A"}
      </p>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto p-10">
          Loading...
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}