import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Book } from 'lucide-react';

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 flex-grow space-y-8">
      {/* Back link */}
      <div>
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-emerald-500 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      <div className="space-y-6">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-2">
          <Book className="h-7 w-7 text-emerald-500" />
          Terms & Conditions
        </h1>
        <p className="text-xs text-gray-400">Last updated: June 2026</p>
        
        <hr className="border-gray-100" />

        <div className="text-xs sm:text-sm leading-relaxed text-gray-600 space-y-6">
          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">1. Acceptance of Terms</h3>
            <p>
              By accessing and using the HelpBank donation platform (the &ldquo;Service&rdquo;), you agree to comply with and be bound by these Terms and Conditions. If you do not agree to these terms, please refrain from using the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">2. Campaign Credibility</h3>
            <p>
              While HelpBank takes rigorous steps to verify campaign documentation (such as medical reports and hospital bills), donors understand that all contributions are made at their own discretion. HelpBank does not guarantee that every campaign will succeed or achieve its fundraising target.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">3. Donation Processing & Fees</h3>
            <p>
              All donations processed through the platform are routed through our secure payment gateway partner, Razorpay. Donors understand that standard third-party processing fees (typically 1.5% - 2%) are charged directly by the gateway and subtracted from the gross donation before disbursement to beneficiaries. HelpBank itself charges 0% platform fees.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-sm sm:text-base font-bold text-gray-900">4. Refund Policy</h3>
            <p>
              Due to the emergency nature of crowdfunding disbursements, donations are disbursed immediately to hospital or beneficiary accounts. Consequently, refunds cannot be processed once the donation has been transferred to the beneficiary. For queries regarding pending payments, contact support@helpbank.in.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
