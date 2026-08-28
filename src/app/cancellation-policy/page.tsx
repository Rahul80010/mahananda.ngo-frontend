'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CancellationPolicy() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/refund-policy');
  }, [router]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 text-center text-sm text-gray-500">
      Redirecting to Refund &amp; Cancellation Policy...
    </div>
  );
}
