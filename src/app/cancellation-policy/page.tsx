'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function CancellationPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
          <ShieldCheck className="h-3 w-3" />
          Donor Portal Compliance
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Cancellation Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Cancellation of Monthly Recurring Donations</h3>
        <p>
          Donors who have opted for our **Monthly Recurring Support Program** can cancel their recurring donation plans at any time. There is no lock-in period or cancellation fee.
        </p>
        <p>
          To stop a monthly subscription:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Log in to your Razorpay/payment wallet dashboard to cancel directly.</li>
          <li>Or email us at **support@mahandana.org** with your subscription details at least **3 business days** before the next scheduled payment date.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Cancellation of Beneficiary Requests</h3>
        <p>
          Beneficiaries who have submitted an application for grants, toolkits, or rehabilitation can cancel their request at any point before direct funding mobilization starts. Once raw materials (like solar pumps or sewing machines) are ordered, the application cannot be cancelled.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Corporate CSR Sponsorship Cancellation</h3>
        <p>
          Corporate partnerships and milestone-linked CSR funds are governed by individual Memorandum of Understanding (MoU) covenants. Cancellation, refunds, and adjustments of those contracts must follow the terms defined in the corporate MoU document.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Volunteer Registration Cancellation</h3>
        <p>
          If you have registered as a field volunteer for help camps, you can cancel or reschedule your participation through the volunteer portal or by notifying the local block coordinator.
        </p>
      </div>

      <hr className="border-gray-150" />

      <div className="flex justify-between items-center text-xs text-gray-400">
        <span>Last Updated: July 2026</span>
        <Link href="/" className="font-bold text-emerald-600 hover:underline flex items-center gap-1">
          <HeartHandshake className="h-4 w-4" />
          Back to HelpBank
        </Link>
      </div>
    </div>
  );
}
