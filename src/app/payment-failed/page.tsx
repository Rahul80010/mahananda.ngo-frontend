'use client';

import React from 'react';
import Link from 'next/link';
import { XCircle, ArrowLeft, LifeBuoy } from 'lucide-react';

export default function PaymentFailed() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 flex-grow flex flex-col justify-center">
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl text-center space-y-6">
        
        {/* Error icon */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 animate-pulse">
          <XCircle className="h-8 w-8 stroke-[2.5]" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Payment Failed</h1>
          <p className="text-xs text-gray-500 leading-relaxed">
            We couldn&apos;t complete your transaction. If any money was deducted from your account, it will be automatically refunded by your bank within 3 to 5 business days.
          </p>
        </div>

        <div className="border border-red-50 rounded-2xl p-4 bg-red-50/20 text-left text-[11px] text-red-700/80 leading-relaxed">
          <strong>Common failure reasons:</strong>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>Incorrect card numbers, CVV, or OTP</li>
            <li>Insufficient balance in bank account</li>
            <li>Session timeout on payment gateway</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-2">
          <Link
            href="/campaigns"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all"
          >
            <ArrowLeft className="h-4 w-4" />
            Try Again
          </Link>
          
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-100 bg-white py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
          >
            <LifeBuoy className="h-4 w-4 text-emerald-500" />
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
