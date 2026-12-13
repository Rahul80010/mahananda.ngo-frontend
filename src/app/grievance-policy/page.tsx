'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function GrievancePolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Consumer & Donor Protection
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Grievance Redressal Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Objective</h3>
        <p>
          Mahandana Social Welfare Foundation is committed to transparency, integrity, and exceptional service. If donors, volunteers, or beneficiaries have complaints, disputes, or concerns regarding fund management, data privacy, or campaign behavior, they can file a grievance under this policy.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Grievance Redressal Officer</h3>
        <p>
          In compliance with the Information Technology Act and NGO trust guidelines, we have appointed a dedicated Grievance Officer:
        </p>
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-xs space-y-1">
          <p><strong>Name:</strong> Ms. Nupur Sen (Compliance & Audit Lead)</p>
          <p><strong>Email:</strong> support@mahanandafoundation.org</p>
          <p><strong>Office Address:</strong> Mahandana Social Welfare Foundation, Survey no - 130 /3 Dehugaon, Pune - 412109</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Resolution Timeline</h3>
        <p>
          Upon receiving a grievance request, we will issue an automated acknowledgement receipt within **48 hours**. The Grievance Officer will investigate the matter and provide a formal resolution response within **15 business days**.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Escapes & Escalations</h3>
        <p>
          If you are not satisfied with the response provided by our Grievance Officer, you may escalate the issue directly to the Board of Trustees by writing to **support@mahanandafoundation.org**, citing your original grievance ticket code.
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
