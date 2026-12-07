'use client';

import React, { useEffect } from 'react';
import { ExternalLink, Heart } from 'lucide-react';
import { DONATE_URL } from '../utils/constants';

export default function DonateRedirect() {
  useEffect(() => {
    window.location.replace(DONATE_URL);
  }, []);

  return (
    <div className="flex-grow flex items-center justify-center px-4 py-24">
      <div className="max-w-md w-full bg-white border border-gray-100 rounded-3xl p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Heart className="h-7 w-7 fill-emerald-500/20" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-black text-gray-900">Redirecting to Mahananda Foundation</h1>
          <p className="text-sm text-gray-500">
            Taking you to our official donation portal at{' '}
            <span className="font-semibold text-gray-700">Mahanandafoundation.in</span>...
          </p>
        </div>
        <a
          href={DONATE_URL}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition-all"
        >
          <span>Continue to Mahananda Foundation</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
