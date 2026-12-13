'use client';

import React from 'react';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import Link from 'next/link';

export default function ShippingPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      <div className="text-center space-y-2 border-b border-gray-100 pb-6">
        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded border border-teal-100">
          <ShieldCheck className="h-3 w-3" />
          Receipt & Kit Deliveries
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight">Shipping & Delivery Policy</h1>
        <p className="text-xs text-gray-400">Mahandana Social Welfare Foundation</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">1. Digital Delivery of Receipts</h3>
        <p>
          All donation receipts and 80G tax exemption certificates are **delivered digitally via email** instantly upon transaction clearance. You will receive an automated confirmation email containing a downloadable PDF receipt link at your registered email address.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">2. Physical Donor Kits & Certificates</h3>
        <p>
          For major corporate sponsors, CSR partners, or select monthly program sponsors, Mahandana Social Welfare Foundation ships physical "Impact Kits" (which include framed appreciation certificates, printed annual review books, and program brochures).
        </p>
        <p>
          These physical kits are processed and handed over to local courier services within **10 working days** of payment.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">3. Shipping Timelines & Tracking</h3>
        <p>
          Once dispatched, courier packages take:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>Metro Cities (e.g. Bengaluru, Mumbai, Delhi):</strong> 3 to 5 working days.</li>
          <li><strong>Other locations in India:</strong> 5 to 7 working days.</li>
        </ul>
        <p>
          A tracking link (Speed Post or BlueDart) will be emailed to your contact address once the package leaves our Bengaluru corporate office.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">4. Shipping Charges</h3>
        <p>
          All shipping costs for donor appreciation kits, framed certificates, or compliance booklets are **borne entirely by the Mahandana Social Welfare Foundation**. No shipping or convenience delivery fees are charged to the donor.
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
