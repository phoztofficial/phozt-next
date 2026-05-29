import React from 'react';

import HeroVendor from '../components/HeroVendor';

function VendorDetailPage({ vendorSlug, initialData }) {
 
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroVendor vendorSlug={vendorSlug} initialData={initialData} />
    </div>
  );
}

export default VendorDetailPage;
