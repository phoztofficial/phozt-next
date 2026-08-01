'use client';

import Link from 'next/link';

export default function ThankYou() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
          alt="Thank You"
          className="w-28 h-28 mx-auto mb-6"
        />

        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Thanks for Submitting
        </h1>

        <p className="text-lg font-medium text-gray-700 mb-2">
          We get you the best vendor for your event
        </p>

        <p className="text-gray-500 mb-8">
          We have received your request and will contact you soon.
        </p>
<button
  onClick={() => {
    console.log("Button clicked");
    window.location.href = "/";
  }}
  className="block w-full py-3 rounded-xl bg-[#DF0E77] text-white font-semibold text-center"
>
  Back to Home
</button>
      </div>
    </div>
  );
}