"use client";

import React from 'react';

import ServiceHeroVendor from '../components/ServiceHeroVendor';

function VendorDetailPage({ vendorSlug, initialData }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <ServiceHeroVendor vendorSlug={vendorSlug} initialData={initialData} />
    </div>
  );
}

export default VendorDetailPage;
