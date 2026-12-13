'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function TransparencyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Financial Disclosure
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Transparency Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Zero Commission Allocation</h3>
        <p>
          Mahananda Foundation operates on a **100% Direct Allocation Guarantee**. We do not deduct any platform fees, commission rates, or advisory percentages from donor contributions. 100% of your funds (excluding minor third-party banking/credit card processing fees) go directly to purchasing raw materials, toolkits, solar pumps, or paying hospital medical bills.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. How Admin Costs Are Funded</h3>
        <p>
          The platform maintenance, server bills, office rentals, and field volunteer salaries of Mahandana Social Welfare Foundation are funded separately by:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Direct seed grants from our Founder Directors.</li>
          <li>Interest earned on corpus funds.</li>
          <li>Specific corporate capacity-building CSR budget allocations.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Continuous Progress Updates</h3>
        <p>
          We provide digital progress updates to all campaign sponsors. Upon completion of a program (e.g. installation of a solar borewell), a volunteer posts pictures, receipt copies, and GPS location coordinates directly to the sponsor\'s registered profile or email.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Annual Financial Auditing</h3>
        <p>
          Our books are audited annually by registered independent Chartered Accountants (CAs). The audit report, IT Return logs, and balance sheets are submitted to the Ministry of Corporate Affairs (MCA) and published openly on our CSR portal.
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
