'use client';

import React, { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Heart, Printer, Share2, ArrowRight, MessageCircle, Check } from 'lucide-react';

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);
import confetti from 'canvas-confetti';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const amount = searchParams.get('amount') || '0';
  const donorName = searchParams.get('donorName') || 'Generous Donor';
  const campaignName = searchParams.get('campaignName') || 'our campaigns';
  const orderId = searchParams.get('orderId') || 'N/A';
  const paymentId = searchParams.get('paymentId') || 'N/A';
  const anonymous = searchParams.get('anonymous') === 'true';

  const commissionRate = searchParams.get('commissionRate');
  const commissionAmount = searchParams.get('commissionAmount');
  const beneficiaryAmount = searchParams.get('beneficiaryAmount');
  const supportHelpbankAmount = searchParams.get('supportHelpbankAmount');
  const totalPayableAmount = searchParams.get('totalPayableAmount');

  const hasBreakdown =
    commissionRate !== null ||
    commissionAmount !== null ||
    beneficiaryAmount !== null ||
    supportHelpbankAmount !== null ||
    totalPayableAmount !== null;

  const parsedAmount = parseFloat(amount) || 0;
  const parsedCommissionRate = commissionRate ? parseFloat(commissionRate) : 0;
  const parsedCommissionAmount = commissionAmount ? parseFloat(commissionAmount) : 0;
  const parsedBeneficiaryAmount = beneficiaryAmount ? parseFloat(beneficiaryAmount) : parsedAmount;
  const parsedSupportAmount = supportHelpbankAmount ? parseFloat(supportHelpbankAmount) : 0;
  const parsedTotalPaid = totalPayableAmount ? parseFloat(totalPayableAmount) : parsedAmount + parsedCommissionAmount + parsedSupportAmount;

  useEffect(() => {
    // Trigger celebration confetti
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#10b981', '#34d399', '#6ee7b7']
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#10b981', '#34d399', '#6ee7b7']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    frame();
  }, []);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const shareText = `I just contributed ₹${parsedTotalPaid.toLocaleString('en-IN')} to "${campaignName}" on HelpBank. Please support this noble cause!`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center print:py-0 print:my-0">
      {/* Success Card */}
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-xl space-y-8 text-center print:border-none print:shadow-none print:p-0">
        
        {/* Animated Check */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500 animate-bounce print:hidden">
          <Check className="h-8 w-8 stroke-[3]" />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Thank You for Your Support!</h1>
          <p className="text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
            Dear {anonymous ? 'Anonymous Donor' : donorName}, your donation of <span className="font-bold text-emerald-600">₹{parsedTotalPaid.toLocaleString('en-IN')}</span> has been received successfully.
          </p>
        </div>

        {/* Digital Receipt Card */}
        <div className="border border-gray-100 rounded-2xl p-6 bg-gray-50/50 text-left text-xs space-y-4 print:bg-white print:border-gray-300">
          <h3 className="text-sm font-bold text-gray-900 border-b border-gray-200/60 pb-2 uppercase tracking-wider text-center">
            Official Donation Receipt
          </h3>
          <div className="grid grid-cols-1 gap-2.5">
            <div className="flex justify-between">
              <span className="text-gray-400">Donor Name:</span>
              <span className="font-bold text-gray-800">{anonymous ? 'Anonymous' : donorName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Contribution Target:</span>
              <span className="font-semibold text-gray-800 text-right max-w-[200px] truncate">{campaignName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Transaction Status:</span>
              <span className="font-bold text-emerald-600">SUCCESSFUL</span>
            </div>
            <div className="flex justify-between border-t border-gray-100 pt-2.5">
              <span className="text-gray-400">Payment ID:</span>
              <span className="font-mono text-gray-600">{paymentId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Order ID:</span>
              <span className="font-mono text-gray-600">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Date & Time:</span>
              <span className="text-gray-600">{new Date().toLocaleString()}</span>
            </div>
            {hasBreakdown ? (
              <>
                <div className="border-t border-gray-100 pt-2.5 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Donation Amount:</span>
                    <span className="font-semibold text-gray-800">₹{parsedAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Platform Commission ({parsedCommissionRate}%):</span>
                    <span className="font-semibold text-gray-800">₹{parsedCommissionAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Campaign Allocation:</span>
                    <span className="font-semibold text-gray-800">₹{parsedBeneficiaryAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Support HelpBank:</span>
                    <span className="font-semibold text-gray-800">₹{parsedSupportAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
                <div className="flex justify-between border-t border-gray-200/60 pt-2.5 text-sm">
                  <span className="font-bold text-gray-900">Total Paid:</span>
                  <span className="font-black text-emerald-600">₹{parsedTotalPaid.toLocaleString('en-IN')}</span>
                </div>
              </>
            ) : (
              <div className="flex justify-between border-t border-gray-200/60 pt-2.5 text-sm">
                <span className="font-bold text-gray-900">Total Contributed:</span>
                <span className="font-black text-emerald-600">₹{parsedAmount.toLocaleString('en-IN')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 print:hidden">
          <button
            onClick={handlePrint}
            className="flex-grow inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
          >
            <Printer className="h-4 w-4" />
            Print Receipt
          </button>
          
          <Link
            href="/campaigns"
            className="flex-grow inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all"
          >
            Browse Other Campaigns
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Share Section */}
        <div className="border-t border-gray-100 pt-6 space-y-3 print:hidden">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center justify-center gap-1">
            <Share2 className="h-3.5 w-3.5" />
            Share with Your Network
          </h4>
          <div className="flex items-center justify-center gap-3">
            {/* Whatsapp */}
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
            >
              <MessageCircle className="h-4.5 w-4.5 fill-current" />
            </a>

            {/* Facebook */}
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.origin : '')}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
            >
              <FacebookIcon className="h-4.5 w-4.5 fill-current" />
            </a>

            {/* Twitter */}
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`}
              target="_blank"
              rel="noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-600 transition-colors"
            >
              <TwitterIcon className="h-4.5 w-4.5 fill-current" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function ThankYou() {
  return (
    <Suspense fallback={
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-emerald-500 mx-auto"></div>
        <p className="text-sm text-gray-500 mt-4">Generating donation summary...</p>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}
