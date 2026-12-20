'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, Heart, Shield, Lock, CreditCard,
  CheckCircle2, XCircle, AlertTriangle, Info, Sparkles
} from 'lucide-react';
import {
  fetchCampaignBySlug,
  fetchCampaigns,
  createDonationOrder,
  verifyDonation,
  fetchCommissionRates,
  Campaign,
  DonationOrderResponse,
} from '../utils/api';
import {
  DEFAULT_COMMISSION_RATES,
  CAUSE_OPTIONS,
  openRazorpayCheckout,
  buildThankYouUrl,
  createMockPaymentId,
} from '../utils/razorpay';

const GENERAL_FUND_CAMPAIGN: Campaign = {
  _id: 'general',
  name: 'Mahananda General Welfare Fund',
  slug: 'general',
  description:
    'Your contribution supports urgent medical aid, child education, women empowerment, farmer relief, and emergency support wherever the need is greatest.',
  story:
    'Contributions to the Mahananda General Welfare Fund are deployed immediately to verified emergencies, medical treatments, and grassroots rehabilitation programs.',
  category: 'Emergency',
  targetAmount: 1000000,
  raisedAmount: 0,
  progress: 0,
  images: ['https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60'],
  documents: [],
  status: 'active',
  featured: true,
  startDate: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const QUICK_AMOUNTS = ['500', '1000', '2500', '5000', '10000'];

export default function DonateCheckoutForm({ slug }: { slug?: string }) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [activeCampaigns, setActiveCampaigns] = useState<Campaign[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string>(slug && slug !== 'general' ? slug : 'general');
  const [loading, setLoading] = useState(true);

  // Form states initialized from URL params cleanly
  const [amount, setAmount] = useState(() => {
    const amountParam = searchParams.get('amount');
    return amountParam && parseFloat(amountParam) > 0 ? amountParam : '1000';
  });
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  // Expanded options
  const [donationFrequency, setDonationFrequency] = useState<'one-time' | 'monthly'>(() => {
    const freqParam = searchParams.get('frequency');
    return freqParam === 'monthly' ? 'monthly' : 'one-time';
  });
  const [sponsorshipCategory, setSponsorshipCategory] = useState(() => {
    const causeParam = searchParams.get('cause');
    return causeParam && CAUSE_OPTIONS.some((opt) => opt.value === causeParam)
      ? causeParam
      : 'General Donation';
  });

  // Commission & Support states
  const [commissionRates, setCommissionRates] = useState<Record<string, number>>(DEFAULT_COMMISSION_RATES);
  const [supportHelpbank, setSupportHelpbank] = useState<number>(0);
  const [isCustomSupport, setIsCustomSupport] = useState<boolean>(false);
  const [customSupportAmount, setCustomSupportAmount] = useState<string>('');
  const [showCommissionTooltip, setShowCommissionTooltip] = useState(false);

  // Checkout states
  const [processing, setProcessing] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showMockModal, setShowMockModal] = useState(false);
  const [mockOrderDetails, setMockOrderDetails] = useState<DonationOrderResponse | null>(null);

  useEffect(() => {
    const loadRates = async () => {
      const rates = await fetchCommissionRates();
      if (Object.keys(rates).length > 0) {
        setCommissionRates({ ...DEFAULT_COMMISSION_RATES, ...rates });
      }
    };
    loadRates();
  }, []);

  useEffect(() => {
    const loadCampaignData = async () => {
      try {
        setLoading(true);
        const list = await fetchCampaigns({ status: 'active' }).catch(() => []);
        if (Array.isArray(list)) {
          setActiveCampaigns(list);
        }

        const effectiveSlug = slug || 'general';
        if (effectiveSlug !== 'general') {
          try {
            const data = await fetchCampaignBySlug(effectiveSlug);
            if (data?.campaign) {
              setCampaign(data.campaign);
              setSelectedTarget(data.campaign.slug);
              return;
            }
          } catch {
            // Slug not found — fallback to general welfare fund
          }
        }

        setCampaign(GENERAL_FUND_CAMPAIGN);
        setSelectedTarget('general');
      } catch (error) {
        console.error('Failed to load campaign for checkout, using general fund.', error);
        setCampaign(GENERAL_FUND_CAMPAIGN);
        setSelectedTarget('general');
      } finally {
        setLoading(false);
      }
    };

    loadCampaignData();
  }, [slug]);

  const handleCampaignSelect = (targetSlug: string) => {
    setSelectedTarget(targetSlug);
    if (targetSlug === 'general') {
      setCampaign(GENERAL_FUND_CAMPAIGN);
      return;
    }
    const found = activeCampaigns.find((c) => c.slug === targetSlug);
    if (found) {
      setCampaign(found);
    }
  };

  // Dynamic calculations: platform commission is added on top of donation amount
  const donationAmount = parseFloat(amount) || 0;
  const currentRate = commissionRates[sponsorshipCategory] ?? 3;
  const commissionAmount = Math.round((donationAmount * currentRate) / 100);
  const beneficiaryAmount = donationAmount;
  const totalPayable = donationAmount + commissionAmount + supportHelpbank;

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!donorName.trim() || !email.trim() || !phone.trim() || !amount) {
      setPaymentError('Please fill out all required fields.');
      return;
    }

    if (isNaN(donationAmount) || donationAmount < 1) {
      setPaymentError('Please enter a valid donation amount of at least ₹1.');
      return;
    }

    try {
      setProcessing(true);
      setPaymentError(null);

      const targetCampaignId =
        campaign?._id && campaign._id !== 'general' ? campaign._id : 'general';
      const targetCampaignName = campaign?.name || GENERAL_FUND_CAMPAIGN.name;

      // 1. Create Razorpay order on backend (server calculates commission & amount as source of truth)
      const order = await createDonationOrder({
        campaignId: targetCampaignId,
        campaignSlug: selectedTarget,
        donorName,
        email,
        phone,
        amount: donationAmount,
        anonymous,
        causeType: sponsorshipCategory,
        supportHelpbankAmount: supportHelpbank,
        frequency: donationFrequency,
        returnOrigin: typeof window !== 'undefined' ? window.location.origin : undefined,
      });

      // 2. Mock simulator fallback (only when backend explicitly runs in mock mode)
      if (order.isMock) {
        setMockOrderDetails(order);
        setShowMockModal(true);
        setProcessing(false);
        return;
      }

      // 3. Launch Razorpay Checkout
      await openRazorpayCheckout({
        order,
        campaignName: order.campaignName || targetCampaignName,
        causeType: sponsorshipCategory,
        donorName,
        email,
        phone,
        onVerifying: () => {
          setVerifying(true);
        },
        onSuccess: ({ campaignName, paymentId }) => {
          setVerifying(false);
          setProcessing(false);
          router.push(
            buildThankYouUrl({
              amount: donationAmount,
              donorName,
              campaignName: campaignName || targetCampaignName,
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
        onFailure: (message) => {
          setVerifying(false);
          setProcessing(false);
          setPaymentError(message);
        },
        onDismiss: () => {
          setVerifying(false);
          setProcessing(false);
        },
      });
    } catch (error: unknown) {
      console.error('Order creation failed:', error);
      setPaymentError(error instanceof Error ? error.message : 'Payment initiation failed. Please try again.');
      setProcessing(false);
      setVerifying(false);
    }
  };

  // Handle Mock Simulation buttons (local dev fallback)
  const handleMockSimulation = async (success: boolean) => {
    setShowMockModal(false);
    setProcessing(true);

    if (!success || !mockOrderDetails) {
      router.push('/payment-failed');
      setProcessing(false);
      return;
    }

    try {
      const mockPaymentId = createMockPaymentId();
      const result = await verifyDonation({
        donationId: mockOrderDetails.donationId,
        orderId: mockOrderDetails.orderId,
        paymentId: mockPaymentId,
      });

      if (result.success) {
        router.push(
          buildThankYouUrl({
            amount: donationAmount,
            donorName,
            campaignName: result.campaignName || campaign?.name || GENERAL_FUND_CAMPAIGN.name,
            orderId: mockOrderDetails.orderId,
            paymentId: mockPaymentId,
            anonymous,
            commissionRate: mockOrderDetails.commissionRate ?? currentRate,
            commissionAmount: mockOrderDetails.commissionAmount ?? commissionAmount,
            beneficiaryAmount: mockOrderDetails.beneficiaryAmount ?? beneficiaryAmount,
            supportHelpbankAmount: mockOrderDetails.supportHelpbankAmount ?? supportHelpbank,
            totalPayableAmount: mockOrderDetails.totalPayableAmount ?? totalPayable,
          })
        );
      } else {
        router.push('/payment-failed');
      }
    } catch (error) {
      console.error('Mock verification failed:', error);
      router.push('/payment-failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-40">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500 mx-auto"></div>
          <p className="text-sm text-gray-500">Initializing secure Razorpay checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Back button */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <Link
          href="/campaigns"
          className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
        >
          Browse All Verified Campaigns →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <form onSubmit={handlePaymentSubmit} className="md:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-4">
            <Heart className="h-5 w-5 text-teal-500 fill-teal-500/20" />
            Together We Rebuild Lives
          </h2>

          {/* Campaign Selector (shown for general / root /donate so donor can target any cause or campaign) */}
          {(!slug || slug === 'general') && activeCampaigns.length > 0 && (
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                Select Campaign or General Fund
              </label>
              <select
                value={selectedTarget}
                onChange={(e) => handleCampaignSelect(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-700 outline-none cursor-pointer focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
              >
                <option value="general">🌟 Mahananda General Welfare Fund (Highest Priority)</option>
                {activeCampaigns.map((camp) => (
                  <option key={camp._id} value={camp.slug}>
                    [{camp.category}] {camp.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Donation Plan selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Donation Frequency</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDonationFrequency('one-time')}
                className={`py-3 rounded-xl text-xs font-bold border transition-all text-center ${donationFrequency === 'one-time'
                    ? 'bg-teal-500 text-white border-teal-500'
                    : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                  }`}
              >
                One-Time Contribution
              </button>
              <button
                type="button"
                onClick={() => setDonationFrequency('monthly')}
                className={`py-3 rounded-xl text-xs font-bold border transition-all text-center ${donationFrequency === 'monthly'
                    ? 'bg-teal-500 text-white border-teal-500'
                    : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                  }`}
              >
                Monthly Pledge Support
              </button>
            </div>
          </div>

          {/* Sponsoring Program */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sponsorship Program / Cause</label>
            <select
              value={sponsorshipCategory}
              onChange={(e) => setSponsorshipCategory(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-600 outline-none cursor-pointer focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
            >
              {CAUSE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.emoji} {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Payment Gateway Info */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Payment Gateway</label>
            <div className="rounded-xl border border-gray-900 bg-gray-900 px-4 py-3 text-xs font-bold text-white flex items-center justify-between gap-2">
              <span>UPI / QR / Credit &amp; Debit Cards / Netbanking</span>
              <span className="text-teal-400 text-[10px] uppercase tracking-wider shrink-0">Razorpay Secure</span>
            </div>
          </div>

          {/* Amount input + quick presets */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Donation Amount (INR)</label>
            <div className="grid grid-cols-5 gap-2">
              {QUICK_AMOUNTS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`py-2 rounded-xl text-xs font-bold border transition-all ${amount === preset
                      ? 'bg-teal-500 text-white border-teal-500 shadow-sm'
                      : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                >
                  ₹{Number(preset).toLocaleString('en-IN')}
                </button>
              ))}
            </div>
            <div className="relative flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-3 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white focus-within:border-teal-500 transition-all duration-200">
              <span className="text-base font-bold text-gray-400 mr-2">₹</span>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full bg-transparent text-base font-bold text-gray-800 outline-none"
                required
              />
            </div>
          </div>

          {/* Name input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Full Name</label>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
              required
            />
          </div>

          {/* Email & Phone input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. +91 9999999999"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                required
              />
            </div>
          </div>

          {/* Anonymous toggle */}
          <div className="flex items-center gap-3 bg-gray-50 rounded-2xl p-4 border border-gray-100/50">
            <input
              type="checkbox"
              id="anonymous-toggle"
              checked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-teal-500 focus:ring-teal-500 cursor-pointer"
            />
            <label htmlFor="anonymous-toggle" className="text-xs font-semibold text-gray-600 cursor-pointer select-none">
              Make my donation anonymous (hide my name from recent public contributors)
            </label>
          </div>

          {/* DONATION SUMMARY SECTION */}
          {donationAmount > 0 && (
            <div className="border border-gray-100 rounded-2xl bg-gray-50/50 p-5 space-y-4">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Donation Summary</h3>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Donation Amount</span>
                  <span className="font-bold text-gray-800">₹{donationAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500 flex items-center gap-1">
                    Mahananda Foundation Platform Commission ({currentRate}%)
                    <span className="relative">
                      <button
                        type="button"
                        onClick={() => setShowCommissionTooltip(!showCommissionTooltip)}
                        className="text-gray-400 hover:text-teal-500 transition-colors"
                      >
                        <Info className="h-3 w-3" />
                      </button>
                      {showCommissionTooltip && (
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-gray-900 text-white text-[10px] rounded-lg p-2.5 leading-relaxed shadow-lg z-10">
                          A small percentage of each donation supports Mahananda Foundation&apos;s platform operations, payment infrastructure, security and service maintenance.
                          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></span>
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="font-semibold text-gray-600">+ ₹{commissionAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Campaign / Beneficiary Allocation</span>
                  <span className="font-bold text-teal-600">₹{beneficiaryAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Support Mahananda Foundation */}
              <div className="border-t border-gray-200/60 pt-4 space-y-2.5">
                <div>
                  <h4 className="text-[11px] font-bold text-gray-800">Support Mahananda Foundation</h4>
                  <p className="text-[10px] text-gray-400 leading-relaxed mt-0.5">
                    Mahananda Foundation is free to use. You can voluntarily contribute to help us maintain and improve the platform. <span className="text-gray-500 font-semibold">(Optional)</span>
                  </p>
                </div>

                <div className="grid grid-cols-5 gap-2">
                  {[
                    { value: 0, label: 'No, thanks' },
                    { value: 49, label: '₹49' },
                    { value: 79, label: '₹79' },
                    { value: 99, label: '₹99' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setIsCustomSupport(false);
                        setCustomSupportAmount('');
                        setSupportHelpbank(opt.value);
                      }}
                      className={`py-2.5 rounded-xl text-[11px] font-bold border transition-all text-center ${!isCustomSupport && supportHelpbank === opt.value
                          ? 'bg-teal-500 text-white border-teal-500 shadow-sm'
                          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                        }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setIsCustomSupport(true);
                      const parsed = parseInt(customSupportAmount) || 0;
                      setSupportHelpbank(parsed);
                    }}
                    className={`py-2.5 rounded-xl text-[11px] font-bold border transition-all text-center ${isCustomSupport
                        ? 'bg-teal-500 text-white border-teal-500 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                      }`}
                  >
                    Custom
                  </button>
                </div>

                {isCustomSupport && (
                  <div className="relative flex items-center bg-white border border-teal-300 rounded-xl px-3 py-2 mt-2 focus-within:ring-2 focus-within:ring-teal-500/20 shadow-sm animate-in fade-in duration-150">
                    <span className="text-xs font-bold text-gray-400 mr-2">₹</span>
                    <input
                      type="number"
                      min="1"
                      value={customSupportAmount}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCustomSupportAmount(val);
                        const parsed = parseInt(val) || 0;
                        setSupportHelpbank(parsed);
                      }}
                      placeholder="Enter custom support amount"
                      className="w-full bg-transparent text-xs font-bold text-gray-800 outline-none"
                      autoFocus
                    />
                  </div>
                )}

                {!isCustomSupport && supportHelpbank === 0 && (
                  <p className="text-[9px] text-gray-400">You can skip this. It&apos;s completely voluntary.</p>
                )}
              </div>

              {/* Total Payable */}
              <div className="border-t border-gray-200/60 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-900">Total Payable</span>
                  <span className="text-lg font-black text-teal-600">₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          {paymentError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
              {paymentError}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={processing || verifying}
            className="w-full rounded-xl bg-teal-500 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-teal-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {verifying ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                Verifying Payment &amp; Generating 80G Receipt...
              </>
            ) : processing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                Opening Razorpay Secure Checkout...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                {`Donate Now via Razorpay${totalPayable > 0 ? ` — ₹${totalPayable.toLocaleString('en-IN')}` : ''}`}
              </>
            )}
          </button>

          {/* Tax exemptions notice card */}
          <div className="border border-teal-100 rounded-2xl bg-teal-50/50 p-4 text-[10px] text-gray-600 leading-relaxed space-y-1">
            <p className="font-bold text-teal-700 flex items-center gap-1">
              <Shield className="h-3.5 w-3.5" />
              Tax Benefit Information (Section 80G)
            </p>
            <p>
              Mahananda Social Welfare Foundation is registered under Section 12A and 80G of the Income Tax Act, 1961. All your contributions are eligible for a <strong>50% Tax Exemption</strong>. The donation receipt and 80G certificate will be sent directly to your registered email address `{email || '...'}` on verification.
            </p>
          </div>
        </form>

        {/* Right Column: Campaign Summary Card */}
        <div className="md:col-span-5 bg-gray-50 border border-gray-100 rounded-3xl p-6 space-y-6 sticky top-24">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Fundraising Target</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 border border-teal-100">
              <Sparkles className="h-3 w-3" />
              80G Eligible
            </span>
          </div>

          <div className="flex gap-4">
            <div className="aspect-[4/3] w-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-200/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={campaign?.images?.[0] || GENERAL_FUND_CAMPAIGN.images[0]}
                alt={campaign?.name || 'Mahananda Foundation'}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-900 line-clamp-2 leading-snug">
                {campaign?.name || GENERAL_FUND_CAMPAIGN.name}
              </h4>
              <p className="text-[10px] text-teal-600 font-bold mt-1">
                {campaign?.category || 'Social Welfare'}
              </p>
            </div>
          </div>

          {campaign?.description && (
            <p className="text-xs text-gray-500 leading-relaxed">{campaign.description}</p>
          )}

          <hr className="border-gray-200" />

          {/* Secure details */}
          <div className="space-y-4 text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-teal-500 shrink-0" />
              <span>Verified Beneficiary (routed directly to hospital or beneficiary account)</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-teal-500 shrink-0" />
              <span>256-bit SSL Encrypted Checkout powered by Razorpay (UPI, QR, Cards, Netbanking)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mock Sandbox Simulation Modal (only shown in local mock mode) */}
      {showMockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Razorpay Payment Sandbox</h3>
              <p className="text-xs text-gray-500">
                The platform is running in <strong>Mock Simulator Mode</strong> because Razorpay test/live keys are not active on the server.
              </p>
            </div>

            <div className="border border-gray-100 rounded-2xl p-4 bg-gray-50/50 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Order ID:</span>
                <span className="font-semibold text-gray-800">{mockOrderDetails?.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Donor Name:</span>
                <span className="font-semibold text-gray-800">{donorName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Donation Amount:</span>
                <span className="font-semibold text-gray-800">₹{donationAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Platform Commission ({mockOrderDetails?.commissionRate ?? currentRate}%):</span>
                <span className="text-gray-600">₹{(mockOrderDetails?.commissionAmount ?? commissionAmount).toLocaleString('en-IN')}</span>
              </div>
              {(mockOrderDetails?.supportHelpbankAmount ?? supportHelpbank) > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Support Mahananda Foundation:</span>
                  <span className="text-gray-600">₹{(mockOrderDetails?.supportHelpbankAmount ?? supportHelpbank).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-100 pt-2">
                <span className="font-bold text-gray-900">Total Payable:</span>
                <span className="font-bold text-teal-600">₹{(mockOrderDetails?.totalPayableAmount ?? totalPayable).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleMockSimulation(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-500 py-3 text-center text-xs font-bold text-white shadow-sm hover:bg-teal-600 transition-all"
              >
                <CheckCircle2 className="h-4 w-4" />
                Simulate Success
              </button>
              <button
                type="button"
                onClick={() => handleMockSimulation(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-3 text-center text-xs font-bold text-red-600 hover:bg-red-100 transition-all"
              >
                <XCircle className="h-4 w-4" />
                Simulate Failure
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

