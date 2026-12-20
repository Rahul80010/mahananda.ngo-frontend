'use client';

import React, { Suspense } from 'react';
import { useParams } from 'next/navigation';
import DonateCheckoutForm from '../../../components/DonateCheckoutForm';

function DonateSlugWrapper() {
  const { slug } = useParams();
  return <DonateCheckoutForm slug={typeof slug === 'string' ? slug : Array.isArray(slug) ? slug[0] : 'general'} />;
}

export default function DonateForm() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-teal-500 mx-auto"></div>
          <p className="text-sm text-gray-500 mt-4">Loading secure donation form...</p>
        </div>
      }
    >
      <DonateSlugWrapper />
    </Suspense>
  );
}
