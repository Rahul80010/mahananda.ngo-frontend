'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function ChildProtectionPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Safety & Ethics Code
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Child Protection Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Core Commitment</h3>
        <p>
          Mahandana Social Welfare Foundation is committed to securing the rights, safety, and dignity of child beneficiaries. Through our Education & Skill Development and Poor Family Rehabilitation programs, we enforce zero-tolerance rules against child exploitation, physical abuse, or neglect.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Media & Photography Rules</h3>
        <p>
          We prioritize children\'s privacy when showcasing success stories or educational campaigns:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Consent:</strong> Written or thumb-print consent from parents or legal guardians is required before taking photos or sharing stories.</li>
          <li><strong>Anonymity:</strong> We change child names or blur faces in public reports when requested by local coordinators or families.</li>
          <li><strong>Dignity:</strong> Photos showing children in distressed, inappropriate, or undignified conditions are strictly prohibited.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Field Volunteer Audits</h3>
        <p>
          All Mahananda Foundation block managers, field volunteers, and study center tutors undergo mandatory background screening checks. We strictly restrict unaccompanied adults from visiting children in study centers without the presence of parent committees or government school teachers.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Reporting Violations</h3>
        <p>
          If you observe any volunteer, trustee, or partner breaching child safety rules or exploiting resources, please email our Child Safeguarding Lead at **support@mahanandafoundation.org** immediately. All complaints are treated with absolute confidentiality.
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
