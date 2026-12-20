'use client';

import React, { Suspense } from 'react';
import DonateCheckoutForm from '../../components/DonateCheckoutForm';

export default function DonatePage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-teal-500 mx-auto"></div>
          <p className="text-sm text-gray-500 mt-4">Loading secure donation form...</p>
        </div>
      }
    >
      <DonateCheckoutForm slug="general" />
    </Suspense>
  );
}

