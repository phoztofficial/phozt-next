import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import HeaderTwo from '../components/headerTwo';
import HeaderOne from '../components/headerOne';
import PrimaryFooter from '../components/primaryFooter';
import { apiGetServicePageBySlugUrl } from '../helper/api';

import ServiceHeroVendor from '../components/ServiceHeroVendor';



function VendorDetailPage() {
  const { slugUrl } = useParams();

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchServicePage = async () => {
      try {
        setLoading(true);
        const response = await apiGetServicePageBySlugUrl(slugUrl);
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };

    fetchServicePage();
  }, [slugUrl]);




  return (
    <div className="min-h-screen bg-gray-50">
      {/* <HeaderOne /> */}
      <HeaderTwo />
      <ServiceHeroVendor/>
      <PrimaryFooter />
    </div>
  );
}

export default VendorDetailPage;