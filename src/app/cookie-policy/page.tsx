'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function CookiePolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          User Privacy compliance
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Cookie Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. What Are Cookies?</h3>
        <p>
          Cookies are small text files stored on your computer or mobile device when you browse websites. They help us remember your login sessions, pre-filled donation inputs, and dashboard preferences, making your browsing experience smooth and secure.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. How We Use Cookies</h3>
        <p>
          Mahananda Foundation uses cookies and local storage parameters for the following tasks:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Authentication:</strong> Keeping you logged in to the Admin Operations Dashboard.</li>
          <li><strong>Security:</strong> Restricting cross-site script validation and detecting duplicate gateway requests.</li>
          <li><strong>Preferences:</strong> Saving your selected donation currency, preset amount chips, or category filters.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Third-Party Analytics Cookies</h3>
        <p>
          We may work with secure analytics partners (like Google Analytics) to monitor traffic speeds and system bottlenecks. These partners drop anonymous tracking cookies that do not collect any personal identity details (like names or phone numbers).
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Controlling Cookies</h3>
        <p>
          You can choose to refuse or delete cookies by adjusting your web browser settings. Please note that disabling cookies may sign you out of the dashboard or block you from launching simulated payments.
        </p>
      </div>

      <hr className="border-gray-150" />

      <div className="flex justify-between items-center text-xs text-gray-400">
        <span>Last Updated: July 2026</span>
        <Link href="/" className="font-bold text-teal-600 hover:underline flex items-center gap-1">
          <HeartHandshake className="h-4 w-4" />
          Back to Mahananda Foundation
        </Link>
      </div>
    </div>
  );
}
