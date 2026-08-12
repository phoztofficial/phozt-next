// [PUBLIC FRONTEND — phozt-next] ServicePagePackages.jsx
//
// Illustrative — wire selectedCityId into whatever global city-selector
// state you already have (context, Zustand, cookie, etc).

import { useEffect, useState } from "react";
import axios from "axios";

export default function ServicePagePackages({ slugUrl, selectedCityId }) {
  const [pageData, setPageData] = useState(null);

  useEffect(() => {
    const url = selectedCityId
      ? `/api/servicepages/slug/${slugUrl}?cityId=${selectedCityId}`
      : `/api/servicepages/slug/${slugUrl}`;

    axios.get(url).then((res) => setPageData(res.data?.data));
  }, [slugUrl, selectedCityId]); // re-fetch (re-resolve URLs) whenever city changes

  if (!pageData) return null;

  return (
    <div className="packages-grid">
      {pageData.packages.map((pkg) => (
        <div key={pkg._id || pkg.title} className="package-card">
          <h3>{pkg.title}</h3>
          <p>{pkg.description}</p>
          <span>{pkg.startingPrice}</span>

          {/* pkg.exploreUrl is already resolved server-side for the
              selected city — this component never touches cityLinks */}
          <a href={pkg.exploreUrl} className="btn-primary">
            {pkg.buttonOneText}
          </a>

          {pkg.whatsapp && (
            <a href="#" className="btn-secondary">
              {pkg.buttonTwoText}
            </a>
          )}
        </div>
      ))}
    </div>
  );
}