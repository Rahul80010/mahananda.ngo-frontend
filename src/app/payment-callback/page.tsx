'use client';

import React, { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { verifyDonation } from '../../utils/api';

function PaymentCallbackContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const orderId = searchParams.get('order_id') || searchParams.get('razorpay_order_id');
    const paymentId = searchParams.get('razorpay_payment_id') || searchParams.get('payment_id') || undefined;
    const signature = searchParams.get('razorpay_signature') || undefined;
    const donationId = searchParams.get('donation_id') || undefined;

    if (!orderId && !donationId) {
      router.replace('/payment-failed');
      return;
    }

    const verify = async () => {
      try {
        const result = await verifyDonation({
          donationId,
          orderId: orderId || undefined,
          paymentId,
          razorpayOrderId: orderId || undefined,
          razorpayPaymentId: paymentId,
          razorpaySignature: signature,
        });

        if (result.success && result.donation) {
          const d = result.donation;
          const params = new URLSearchParams({
            amount: String(d.amount),
            donorName: d.donorName || '',
            campaignName: result.campaignName || '',
            orderId: d.orderId || orderId || '',
            paymentId: d.paymentId || '',
            anonymous: String(Boolean(d.anonymous)),
            commissionRate: String(d.commissionRate ?? 0),
            commissionAmount: String(d.commissionAmount ?? 0),
            beneficiaryAmount: String(d.beneficiaryAmount ?? d.amount),
            supportHelpbankAmount: String(d.supportHelpbankAmount ?? 0),
            totalPayableAmount: String(d.totalPayableAmount ?? d.amount),
          });
          router.replace(`/thank-you?${params.toString()}`);
        } else {
          router.replace('/payment-failed');
        }
      } catch (error) {
        console.error('Payment callback verification failed:', error);
        router.replace('/payment-failed');
      }
    };

    verify();
  }, [searchParams, router]);

  return (
    <div className="flex-grow flex items-center justify-center py-40">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500 mx-auto"></div>
        <h2 className="text-lg font-bold text-gray-900">Verifying your payment...</h2>
        <p className="text-sm text-gray-500">Please wait while we confirm your transaction with Razorpay.</p>
      </div>
    </div>
  );
}

export default function PaymentCallbackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-grow flex items-center justify-center py-40">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500 mx-auto"></div>
        </div>
      }
    >
      <PaymentCallbackContent />
    </Suspense>
  );
}
