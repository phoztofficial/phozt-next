import React from 'react';
import { useRouter } from 'next/navigation';

const ThankYou = () => {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
          alt="Thank You"
          className="w-32 mx-auto mb-6"
        />

        {/* <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Thanks for submitting!
        </h1> */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
          Thanks for Submitting
        </h1>

        {/* <p className="text-gray-600 mb-6">
          We have received your request and will reach you soon.
        </p> */}
        <p className="text-gray-700 font-medium text-lg mb-3">
          We get you best vendor for your event
        </p>
        <p className="text-gray-500 text-sm mb-6">
          We have received your request and will contact you soon.
        </p>
        <p
          onClick={() => router.push('/')}
          className="mt-4 text-blue-600 hover:text-blue-800 cursor-pointer text-sm font-medium"
        >
          Back to Home
        </p>
      </div>
    </div>
  );
};

export default ThankYou;
