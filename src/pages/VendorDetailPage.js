import React from 'react';
import HeaderTwo from '../components/headerTwo';
import HeaderOne from '../components/headerOne';
import PrimaryFooter from '../components/primaryFooter';

import HeroVendor from '../components/HeroVendor';

function VendorDetailPage() {
 
  return (
    <div className="min-h-screen bg-gray-50">
      {/* <HeaderOne /> */}
      <HeaderTwo />
      <HeroVendor/>
      <PrimaryFooter />
    </div>
  );
}

export default VendorDetailPage;