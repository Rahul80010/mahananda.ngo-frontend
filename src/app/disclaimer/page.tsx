'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function Disclaimer() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          General Site Disclosures
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Disclaimer</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Information Accuracy</h3>
        <p>
          While Mahananda Foundation conducts thorough on-site verification checks on beneficiaries, campaign stories, hospital admission receipts, and expense quotes, the website content is provided on an "as is" and "as available" basis. Mahandana Social Welfare Foundation makes no warranties regarding the complete real-time accuracy of medical recovery times or startup success rates.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. No Professional Advice</h3>
        <p>
          Any material or resources displayed on this platform are for informational and charitable purposes only. They do not constitute professional medical advice, financial investment advice, or legal consultation. Donors are encouraged to review campaign document attachments independently before committing large contributions.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Third-Party Links & Hospitals</h3>
        <p>
          Mahananda Foundation may contain links to third-party hospital portals, corporate partner websites, or government databases. We do not inspect, endorse, or assume liability for the content, privacy guidelines, or transaction setups of these external networks.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Treatment Outcomes</h3>
        <p>
          Mahandana Social Welfare Foundation acts as a fundraising support bridge. We are not a medical care center or healthcare provider. We assume no responsibility or liability for the success, failure, or quality of clinical treatments, surgeries, or medication provided by hospitals to sponsored patients.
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
