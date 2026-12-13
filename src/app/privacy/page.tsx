import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 flex-grow space-y-8">
      {/* Back link */}
      <div>
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-500 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="space-y-6">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-teal-500" />
          Privacy Policy
        </h1>
        <p className="text-xs text-gray-400">Last updated: June 2026</p>
        
        <hr className="border-gray-100" />

        <div className="text-xs sm:text-sm leading-relaxed text-gray-600 space-y-6">
          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">1. Information We Collect</h3>
            <p>
              When you make a donation or contact us, we collect personal details such as your name, email address, phone number, and transaction values. This data is required to process donations, send digital receipts, and verify transaction authenticity.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">2. Sharing Options and Anonymity</h3>
            <p>
              If you check the &ldquo;Make my donation anonymous&rdquo; option during checkout, we hide your name from the public list of recent donors on the campaign page. However, your data is still collected in our secure backend logs for compliance, receipt emailing, and tax reporting.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">3. Payment Security</h3>
            <p>
              We prioritize the safety of your financial data. All card details and banking requests are handled directly by Cashfree (our PCI-DSS compliant payment gateway). Mahananda Foundation does not store or process card numbers, banking credentials, or CVVs on its servers.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">4. Contact Information</h3>
            <p>
              For any questions regarding your data privacy, account logs, or request for data deletion, please reach out to us at support@mahanandafoundation.org.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
