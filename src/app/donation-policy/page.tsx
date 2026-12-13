'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function DonationPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Trust & Stewardship Guidelines
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Donation Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Gift Acceptance Rules</h3>
        <p>
          Mahandana Social Welfare Foundation accepts voluntary contributions in Indian Rupees (INR) from Indian citizens, NRI cards, and local corporates. All donations must be sourced from legitimate incomes. We reserve the right to refuse or return donations that appear to be sourced from illegal or unauthorized routes.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Allocation of Funds</h3>
        <p>
          Mahananda Foundation operates on a **Direct Disbursement Model**. Donations received for specific campaigns are allocated directly to pay hospital bills, buy vocational toolkits, or install solar pump structures. If a campaign becomes overfunded or the beneficiary recovers before funds are fully utilized, the remaining balance will be redirected to the "General Welfare Fund" to support other emergency cases.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Foreign Contributions (FCRA)</h3>
        <p>
          Currently, Mahandana Social Welfare Foundation accepts local domestic donations and corporate CSR packages. We **cannot accept direct international wire transfers** from foreign citizens who do not possess an Indian PAN card/passport, in compliance with foreign contribution regulatory laws.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Anonymity Preference</h3>
        <p>
          Donors have the right to request anonymity. If you tick the "Make my donation anonymous" option on checkout, your name and profile will be hidden from public logs on the Mahananda Foundation website. However, for tax filing and audit compliance, your full details must be logged on our secure admin database.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">5. 80G Tax Exemption Receipts</h3>
        <p>
          Donation receipts are generated dynamically. Under Section 80G of the Income Tax Act, 1961, tax deductions will be sent to the donor\'s registered email in January following the end of the tax financial year.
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
