'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  X, Heart, CreditCard, Shield, Lock, CheckCircle2, XCircle, AlertTriangle
} from 'lucide-react';
import {
  createDonationOrder,
  verifyDonation,
  fetchCommissionRates,
  DonationOrderResponse,
} from '../utils/api';
import {
  DEFAULT_COMMISSION_RATES,
  CAUSE_OPTIONS,
  openRazorpayCheckout,
  buildThankYouUrl,
  createMockPaymentId,
} from '../utils/razorpay';

export interface QuickDonateModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultAmount?: string;
  defaultCause?: string;
  campaignId?: string;
  campaignSlug?: string;
  campaignName?: string;
}

const PRESET_AMOUNTS = ['500', '1000', '2500', '5000'];

function QuickDonateModalContent({
  onClose,
  defaultAmount = '1000',
  defaultCause = 'General Donation',
  campaignId = 'general',
  campaignSlug = 'general',
  campaignName = 'Mahananda General Welfare Fund',
}: Omit<QuickDonateModalProps, 'isOpen'>) {
  const router = useRouter();

  const [amount, setAmount] = useState(defaultAmount || '1000');
  const [causeType, setCauseType] = useState(() =>
    CAUSE_OPTIONS.some((o) => o.value === defaultCause) ? defaultCause : 'General Donation'
  );
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  const [commissionRates, setCommissionRates] = useState<Record<string, number>>(DEFAULT_COMMISSION_RATES);
  const [processing, setProcessing] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [mockOrder, setMockOrder] = useState<DonationOrderResponse | null>(null);

  useEffect(() => {
    fetchCommissionRates().then((rates) => {
      if (Object.keys(rates).length > 0) {
        setCommissionRates({ ...DEFAULT_COMMISSION_RATES, ...rates });
      }
    });
  }, []);

  const donationAmount = parseFloat(amount) || 0;
  const rate = commissionRates[causeType] ?? 3;
  const commissionAmount = Math.round((donationAmount * rate) / 100);
  const totalPayable = donationAmount + commissionAmount;

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !email.trim() || !phone.trim() || donationAmount < 1) {
      setErrorMsg('Please fill in your name, email, phone number, and a valid amount.');
      return;
    }

    try {
      setProcessing(true);
      setErrorMsg(null);

      const order = await createDonationOrder({
        campaignId,
        campaignSlug,
        donorName,
        email,
        phone,
        amount: donationAmount,
        anonymous,
        causeType,
        supportHelpbankAmount: 0,
        frequency: 'one-time',
        returnOrigin: typeof window !== 'undefined' ? window.location.origin : undefined,
      });

      if (order.isMock) {
        setMockOrder(order);
        setProcessing(false);
        return;
      }

      await openRazorpayCheckout({
        order,
        campaignName: order.campaignName || campaignName,
        causeType,
        donorName,
        email,
        phone,
        onVerifying: () => setVerifying(true),
        onSuccess: ({ campaignName: resolvedName, paymentId }) => {
          setVerifying(false);
          setProcessing(false);
          onClose();
          router.push(
            buildThankYouUrl({
              amount: donationAmount,
              donorName,
              campaignName: resolvedName || campaignName,
              orderId: order.orderId,
              paymentId,
              anonymous,
              commissionRate: order.commissionRate,
              commissionAmount: order.commissionAmount,
              beneficiaryAmount: order.beneficiaryAmount,
              supportHelpbankAmount: order.supportHelpbankAmount,
              totalPayableAmount: order.totalPayableAmount,
            })
          );
        },
        onFailure: (msg) => {
          setVerifying(false);
          setProcessing(false);
          setErrorMsg(msg);
        },
        onDismiss: () => {
          setVerifying(false);
          setProcessing(false);
        },
      });
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start Razorpay checkout. Please try again.');
      setProcessing(false);
      setVerifying(false);
    }
  };

  const handleMockResult = async (success: boolean) => {
    if (!mockOrder) return;
    if (!success) {
      onClose();
      router.push('/payment-failed');
      return;
    }
    try {
      setProcessing(true);
      const mockPaymentId = createMockPaymentId();
      const result = await verifyDonation({
        donationId: mockOrder.donationId,
        orderId: mockOrder.orderId,
        paymentId: mockPaymentId,
      });
      if (result.success) {
        onClose();
        router.push(
          buildThankYouUrl({
            amount: donationAmount,
            donorName,
            campaignName: result.campaignName || campaignName,
            orderId: mockOrder.orderId,
            paymentId: mockPaymentId,
            anonymous,
            commissionRate: mockOrder.commissionRate ?? rate,
            commissionAmount: mockOrder.commissionAmount ?? commissionAmount,
            beneficiaryAmount: mockOrder.beneficiaryAmount ?? donationAmount,
            supportHelpbankAmount: 0,
            totalPayableAmount: mockOrder.totalPayableAmount ?? totalPayable,
          })
        );
      } else {
        onClose();
        router.push('/payment-failed');
      }
    } catch {
      onClose();
      router.push('/payment-failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl space-y-5 relative max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close donation modal"
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-50"
        >
          <X className="h-5 w-5" />
        </button>

        {mockOrder ? (
          <div className="space-y-5 pt-2">
            <div className="text-center space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Razorpay Sandbox Simulator</h3>
              <p className="text-xs text-gray-500">
                Mock mode active for Order <span className="font-mono font-semibold">{mockOrder.orderId}</span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleMockResult(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-500 py-3 text-xs font-bold text-white hover:bg-teal-600"
              >
                <CheckCircle2 className="h-4 w-4" />
                Simulate Success
              </button>
              <button
                type="button"
                onClick={() => handleMockResult(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-3 text-xs font-bold text-red-600 hover:bg-red-100"
              >
                <XCircle className="h-4 w-4" />
                Simulate Failure
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDonate} className="space-y-4">
            <div className="pr-8">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-100">
                <Heart className="h-3 w-3 fill-teal-600" />
                Instant 80G Donation
              </span>
              <h3 className="text-lg font-black text-gray-900 mt-1.5">{campaignName}</h3>
            </div>

            {/* Amount Presets */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Select Amount (INR)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(preset)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      amount === preset
                        ? 'bg-teal-500 text-white border-teal-500 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    ₹{Number(preset).toLocaleString('en-IN')}
                  </button>
                ))}
              </div>
              <div className="relative flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white focus-within:border-teal-500">
                <span className="text-sm font-bold text-gray-400 mr-2">₹</span>
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Custom amount"
                  className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none"
                  required
                />
              </div>
            </div>

            {/* Cause */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cause / Program</label>
              <select
                value={causeType}
                onChange={(e) => setCauseType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 text-xs font-bold text-gray-700 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500"
              >
                {CAUSE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.emoji} {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Donor Info */}
            <div className="space-y-3">
              <input
                type="text"
                value={donorName}
                onChange={(e) => setDonorName(e.target.value)}
                placeholder="Full Name *"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500"
                required
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500"
                  required
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone (10 digits) *"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500"
                  required
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <input
                type="checkbox"
                id="quick-anon"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-teal-500 focus:ring-teal-500 cursor-pointer"
              />
              <label htmlFor="quick-anon" className="text-[11px] font-semibold text-gray-600 cursor-pointer">
                Donate anonymously
              </label>
            </div>

            {donationAmount > 0 && (
              <div className="rounded-xl bg-gray-50 border border-gray-100 p-3 text-[11px] space-y-1">
                <div className="flex justify-between text-gray-500">
                  <span>Donation Amount</span>
                  <span className="font-semibold text-gray-800">₹{donationAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Platform Fee ({rate}%)</span>
                  <span className="font-semibold text-gray-700">+ ₹{commissionAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-1.5 font-bold text-gray-900">
                  <span>Total Payable</span>
                  <span className="text-teal-600">₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={processing || verifying}
              className="w-full rounded-xl bg-teal-500 py-3 text-center text-sm font-bold text-white shadow-md hover:bg-teal-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {verifying ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                  Verifying Razorpay Payment...
                </>
              ) : processing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                  Opening Razorpay...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  {`Pay ₹${totalPayable.toLocaleString('en-IN')} via Razorpay`}
                </>
              )}
            </button>

            <div className="flex items-center justify-between text-[10px] text-gray-400 pt-1">
              <span className="flex items-center gap-1">
                <Lock className="h-3 w-3 text-teal-500" />
                UPI, Cards, Netbanking (Razorpay)
              </span>
              <Link
                href={`/donate/${campaignSlug}?amount=${donationAmount || 1000}&cause=${encodeURIComponent(causeType)}`}
                onClick={onClose}
                className="font-bold text-teal-600 hover:underline flex items-center gap-1"
              >
                <Shield className="h-3 w-3" />
                Full Checkout Options →
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function QuickDonateModal({ isOpen, ...props }: QuickDonateModalProps) {
  if (!isOpen) return null;
  return (
    <QuickDonateModalContent
      key={`${props.campaignSlug || 'general'}-${props.defaultAmount || '1000'}-${props.defaultCause || 'General'}`}
      {...props}
    />
  );
}
