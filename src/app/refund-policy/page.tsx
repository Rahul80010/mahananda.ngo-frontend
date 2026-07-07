'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
          <ShieldCheck className="h-3 w-3" />
          Compliance & Transparency
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Refund Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Donations as Final Contributions</h3>
        <p>
          All donations made to Mahandana Social Welfare Foundation (via the HelpBank platform or directly to our bank account) are considered voluntary contributions. As a registered charity supporting active social welfare causes, **donations are generally non-refundable** once disbursed to campaigns.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Refund Request Window</h3>
        <p>
          If you made an error in your contribution amount or initiated a duplicate payment by mistake, you can request a refund within **7 business days** of the transaction date. Requests received after 7 days cannot be processed as funds may have already been disbursed to hospitals, vendors, or beneficiaries.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. How to Request a Refund</h3>
        <p>
          To request a refund, please email our finance desk at **finance@mahandana.org** with the following details:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li>Donor Full Name & Registered Email</li>
          <li>Date & Exact Time of transaction</li>
          <li>Amount contributed (INR)</li>
          <li>Transaction ID & Order ID (from receipt/bank statement)</li>
          <li>Reason for requesting the refund</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Processing & Timelines</h3>
        <p>
          Approved refunds will be processed back to the **original payment source** (such as the same bank account, UPI ID, or credit card used during payment). Refund disbursements take **5 to 7 working days** to reflect in your account, depending on standard banking gateway clearance times.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">5. 80G Certificate Cancellation</h3>
        <p>
          Please note that upon processing a refund, any **Tax Exemption Certificate (Form 10BE / 80G Certificate)** issued for the transaction will stand cancelled and void. It is illegal to claim tax deductions on refunded charitable contributions.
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
