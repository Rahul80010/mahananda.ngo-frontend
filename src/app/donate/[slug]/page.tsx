'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, Heart, Shield, Lock, CreditCard, 
  CheckCircle2, XCircle, AlertTriangle, Info
} from 'lucide-react';
import { fetchCampaignBySlug, fetchCampaigns, createDonationOrder, verifyDonation, fetchCommissionRates, Campaign } from '../../../utils/api';

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    _id: 'mock-1',
    name: 'Help Baby Aarav Beat Acute Leukemia',
    slug: 'help-baby-aarav-beat-acute-leukemia',
    description: '3-year-old Aarav needs an urgent bone marrow transplant to fight blood cancer. Please help save his life.',
    story: 'Baby Aarav was diagnosed with Leukemia last month. His family has exhausted all savings and requires ₹10 Lakhs immediately for chemotherapy and transplant surgery.',
    category: 'Medical',
    targetAmount: 1000000,
    raisedAmount: 680000,
    progress: 68,
    images: ['https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=60'],
    documents: [],
    status: 'active',
    featured: true,
    startDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Default commission rates (fallback)
const DEFAULT_COMMISSION_RATES: Record<string, number> = {
  "Medical / Healthcare Support": 3,
  "Education / Student Support": 3,
  "Women & Family Support": 3,
  "Farmer Support": 3,
  "Animal / Veterinary Support": 3,
  "Environment / Social Projects": 3,
  "NGO / Social Organization": 3,
  "Business / Startup Support": 5,
  "Personal / Family Help": 3,
  "General Donation": 3,
};

// Sponsorship cause options
const CAUSE_OPTIONS = [
  { value: "General Donation", label: "General Donation (Direct Welfare Allocation)", emoji: "❤️" },
  { value: "Medical / Healthcare Support", label: "Medical / Healthcare Support", emoji: "🏥" },
  { value: "Education / Student Support", label: "Education / Student Support", emoji: "🎓" },
  { value: "Women & Family Support", label: "Women & Family Support", emoji: "👩" },
  { value: "Farmer Support", label: "Farmer Support", emoji: "👨‍🌾" },
  { value: "Animal / Veterinary Support", label: "Animal / Veterinary Support", emoji: "🐄" },
  { value: "Environment / Social Projects", label: "Environment / Social Projects", emoji: "🌱" },
  { value: "NGO / Social Organization", label: "NGO / Social Organization", emoji: "🤝" },
  { value: "Business / Startup Support", label: "Business / Startup Support", emoji: "🚀" },
  { value: "Personal / Family Help", label: "Personal / Family Help", emoji: "👨‍👩‍👧" },
];

// Helper: Dynamically load Cashfree JS v3 SDK in the browser
const loadCashfreeScript = (): Promise<boolean> => {
  if (typeof window !== 'undefined' && (window as any).Cashfree) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector('script[src="https://sdk.cashfree.com/js/v3/cashfree.js"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(true));
      existing.addEventListener('error', () => resolve(false));
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://sdk.cashfree.com/js/v3/cashfree.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

function DonateFormContent() {
  const { slug } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [amount, setAmount] = useState('1000');
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  // Expanded options
  const [donationFrequency, setDonationFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [sponsorshipCategory, setSponsorshipCategory] = useState('General Donation');

  // Commission & Support states
  const [commissionRates, setCommissionRates] = useState<Record<string, number>>(DEFAULT_COMMISSION_RATES);
  const [supportHelpbank, setSupportHelpbank] = useState<number>(0);
  const [isCustomSupport, setIsCustomSupport] = useState<boolean>(false);
  const [customSupportAmount, setCustomSupportAmount] = useState<string>('');
  const [showCommissionTooltip, setShowCommissionTooltip] = useState(false);

  // Checkout states
  const [processing, setProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showMockModal, setShowMockModal] = useState(false);
  const [mockOrderDetails, setMockOrderDetails] = useState<any>(null);

  useEffect(() => {
    // Read pre-filled amount from URL query
    const amountParam = searchParams.get('amount');
    if (amountParam) {
      setAmount(amountParam);
    }
  }, [searchParams]);

  useEffect(() => {
    // Fetch commission rates from backend
    const loadRates = async () => {
      const rates = await fetchCommissionRates();
      if (Object.keys(rates).length > 0) {
        setCommissionRates({ ...DEFAULT_COMMISSION_RATES, ...rates });
      }
    };
    loadRates();
  }, []);

  useEffect(() => {
    if (!slug) return;
    const loadCampaign = async () => {
      try {
        setLoading(true);
        try {
          const data = await fetchCampaignBySlug(slug as string);
          if (data && data.campaign) {
            setCampaign(data.campaign);
            return;
          }
        } catch {
          // Slug not found (e.g. /donate/general or sample link): try first active campaign from backend
        }

        const activeList = await fetchCampaigns({ status: 'active' });
        if (Array.isArray(activeList) && activeList.length > 0) {
          setCampaign(activeList[0]);
          return;
        }

        const found = MOCK_CAMPAIGNS.find(c => c.slug === slug) || MOCK_CAMPAIGNS[0];
        setCampaign(found);
      } catch (error) {
        console.error('Failed to load campaign for checkout, fallback to mock.', error);
        const found = MOCK_CAMPAIGNS.find(c => c.slug === slug) || MOCK_CAMPAIGNS[0];
        setCampaign(found);
      } finally {
        setLoading(false);
      }
    };
    loadCampaign();
  }, [slug]);

  // Dynamic calculations: platform commission is added on top of donation amount
  const donationAmount = parseFloat(amount) || 0;
  const currentRate = commissionRates[sponsorshipCategory] ?? 3;
  const commissionAmount = Math.round((donationAmount * currentRate) / 100);
  const beneficiaryAmount = donationAmount;
  const totalPayable = donationAmount + commissionAmount + supportHelpbank;

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!donorName.trim() || !email.trim() || !phone.trim() || !amount) {
      alert('Please fill out all required fields');
      return;
    }

    if (isNaN(donationAmount) || donationAmount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }

    try {
      setProcessing(true);
      setPaymentError(null);

      if (!campaign?._id || campaign._id === 'mock-1') {
        throw new Error('Unable to load live campaign details from server. Please refresh the page and try again.');
      }

      // 1. Create Cashfree order on backend (server calculates commission as source of truth)
      const order = await createDonationOrder({
        campaignId: campaign._id,
        donorName,
        email,
        phone,
        amount: donationAmount,
        anonymous,
        causeType: sponsorshipCategory,
        supportHelpbankAmount: supportHelpbank,
        returnOrigin: typeof window !== 'undefined' ? window.location.origin : undefined,
      });

      // 2. Determine if we are running in simulated mock mode
      if (order.isMock) {
        setMockOrderDetails(order);
        setShowMockModal(true);
        setProcessing(false);
        return;
      }

      if (!order.paymentSessionId) {
        throw new Error('Cashfree payment session could not be initialized.');
      }

      // 3. Real Cashfree v3 checkout flow
      const scriptLoaded = await loadCashfreeScript();
      if (!scriptLoaded || !(window as any).Cashfree) {
        alert('Failed to load Cashfree payment gateway script. Please check your network connection.');
        setProcessing(false);
        return;
      }

      const cashfree = (window as any).Cashfree({
        mode: order.environment || 'production',
      });

      const checkoutResult = await cashfree.checkout({
        paymentSessionId: order.paymentSessionId,
        redirectTarget: '_modal',
      });

      // If Cashfree triggered a redirect to return_url, /payment-callback will verify the payment
      if (checkoutResult?.redirect) {
        return;
      }

      // Verify order status on backend after modal closes or payment finishes
      try {
        const result = await verifyDonation({
          donationId: order.donationId,
          orderId: order.orderId,
        });

        if (result.success) {
          const paymentId = result.donation?.paymentId || `cf_${order.orderId}`;
          router.push(
            `/thank-you?amount=${donationAmount}&donorName=${encodeURIComponent(donorName)}&campaignName=${encodeURIComponent(campaign?.name || '')}&orderId=${order.orderId}&paymentId=${encodeURIComponent(paymentId)}&anonymous=${anonymous}&commissionRate=${order.commissionRate}&commissionAmount=${order.commissionAmount}&beneficiaryAmount=${order.beneficiaryAmount}&supportHelpbankAmount=${order.supportHelpbankAmount}&totalPayableAmount=${order.totalPayableAmount}`
          );
        } else {
          router.push('/payment-failed');
        }
      } catch (verifyErr: any) {
        if (verifyErr?.status === 'ACTIVE') {
          // User closed the checkout modal without completing payment, or Cashfree modal reported an init error
          setProcessing(false);
          if (checkoutResult?.error?.message) {
            setPaymentError(checkoutResult.error.message);
          }
          return;
        }
        console.error('Cashfree payment verification failed:', verifyErr);
        router.push('/payment-failed');
      }

    } catch (error: any) {
      console.error('Order creation failed:', error);
      setPaymentError(error.message || 'Payment initiation failed. Please try again.');
      setProcessing(false);
    }
  };

  // Handle Mock Simulation buttons
  const handleMockSimulation = async (success: boolean) => {
    setShowMockModal(false);
    setProcessing(true);

    if (!success) {
      router.push('/payment-failed');
      setProcessing(false);
      return;
    }

    try {
      const mockPaymentId = `pay_mock_${Math.random().toString(36).substring(2, 15)}`;
      const result = await verifyDonation({
        donationId: mockOrderDetails.donationId,
        orderId: mockOrderDetails.orderId,
        paymentId: mockPaymentId,
      });

      if (result.success) {
        const serverCommRate = mockOrderDetails.commissionRate ?? currentRate;
        const serverCommAmt = mockOrderDetails.commissionAmount ?? commissionAmount;
        const serverBenAmt = mockOrderDetails.beneficiaryAmount ?? beneficiaryAmount;
        const serverSupportAmt = mockOrderDetails.supportHelpbankAmount ?? supportHelpbank;
        const serverTotalAmt = mockOrderDetails.totalPayableAmount ?? totalPayable;

        router.push(`/thank-you?amount=${donationAmount}&donorName=${encodeURIComponent(donorName)}&campaignName=${encodeURIComponent(campaign?.name || '')}&orderId=${mockOrderDetails.orderId}&paymentId=${mockPaymentId}&anonymous=${anonymous}&commissionRate=${serverCommRate}&commissionAmount=${serverCommAmt}&beneficiaryAmount=${serverBenAmt}&supportHelpbankAmount=${serverSupportAmt}&totalPayableAmount=${serverTotalAmt}`);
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
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-emerald-500 mx-auto"></div>
          <p className="text-sm text-gray-500">Initializing checkout...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Back button */}
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-emerald-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <form onSubmit={handlePaymentSubmit} className="md:col-span-7 bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <h2 className="text-xl font-black text-gray-900 flex items-center gap-2 border-b border-gray-50 pb-4">
            <Heart className="h-5 w-5 text-emerald-500 fill-emerald-500/20" />
            Together We Rebuild Lives
          </h2>

          {/* Donation Plan selector */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Donation Frequency</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDonationFrequency('one-time')}
                className={`py-3 rounded-xl text-xs font-bold border transition-all text-center ${
                  donationFrequency === 'one-time'
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                }`}
              >
                One-Time Contribution
              </button>
              <button
                type="button"
                onClick={() => setDonationFrequency('monthly')}
                className={`py-3 rounded-xl text-xs font-bold border transition-all text-center ${
                  donationFrequency === 'monthly'
                    ? 'bg-emerald-500 text-white border-emerald-500'
                    : 'bg-white text-gray-600 border-gray-150 hover:bg-gray-50'
                }`}
              >
                Monthly Recurring support
              </button>
            </div>
          </div>

          {/* Sponsoring Program */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Sponsorship Program / Cause</label>
            <select
              value={sponsorshipCategory}
              onChange={(e) => setSponsorshipCategory(e.target.value)}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-600 outline-none cursor-pointer focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
            >
              {CAUSE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.emoji} {opt.label}</option>
              ))}
            </select>
          </div>

          {/* Payment Gateway Info */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Payment Gateway</label>
            <div className="rounded-xl border border-gray-900 bg-gray-900 px-4 py-3 text-xs font-bold text-white flex items-center justify-between">
              <span>UPI / QR / Credit &amp; Debit Cards / Netbanking</span>
              <span className="text-emerald-400 text-[10px] uppercase tracking-wider">Cashfree Secure</span>
            </div>
          </div>

          {/* Amount input */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Donation Amount (INR)</label>
            <div className="relative flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-3 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:bg-white focus-within:border-emerald-500 transition-all duration-200">
              <span className="text-base font-bold text-gray-400 mr-2">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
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
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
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
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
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
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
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
              className="h-4 w-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="anonymous-toggle" className="text-xs font-semibold text-gray-600 cursor-pointer select-none">
              Make my donation anonymous (hide my name from recent public contributors)
            </label>
          </div>

          {/* ═══════════════════════════════════════════════
              DONATION SUMMARY SECTION
              ═══════════════════════════════════════════════ */}
          {donationAmount > 0 && (
            <div className="border border-gray-100 rounded-2xl bg-gray-50/50 p-5 space-y-4">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Donation Summary</h3>
              
              {/* Amount breakdown */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Donation Amount</span>
                  <span className="font-bold text-gray-800">₹{donationAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500 flex items-center gap-1">
                    HelpBank Platform Commission ({currentRate}%)
                    <span className="relative">
                      <button
                        type="button"
                        onClick={() => setShowCommissionTooltip(!showCommissionTooltip)}
                        className="text-gray-400 hover:text-emerald-500 transition-colors"
                      >
                        <Info className="h-3 w-3" />
                      </button>
                      {showCommissionTooltip && (
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-gray-900 text-white text-[10px] rounded-lg p-2.5 leading-relaxed shadow-lg z-10">
                          A small percentage of each donation supports HelpBank&apos;s platform operations, payment infrastructure, security and service maintenance.
                          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></span>
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="font-semibold text-gray-600">+ ₹{commissionAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Campaign / Beneficiary Allocation</span>
                  <span className="font-bold text-emerald-600">₹{beneficiaryAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Support HelpBank */}
              <div className="border-t border-gray-200/60 pt-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-[11px] font-bold text-gray-800">Support HelpBank</h4>
                    <p className="text-[10px] text-gray-400 leading-relaxed mt-0.5">
                      HelpBank is free to use. You can voluntarily contribute to help us maintain and improve the platform. <span className="text-gray-500 font-semibold">(Optional)</span>
                    </p>
                  </div>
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
                      className={`py-2.5 rounded-xl text-[11px] font-bold border transition-all text-center ${
                        !isCustomSupport && supportHelpbank === opt.value
                          ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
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
                    className={`py-2.5 rounded-xl text-[11px] font-bold border transition-all text-center ${
                      isCustomSupport
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    Custom
                  </button>
                </div>

                {isCustomSupport && (
                  <div className="relative flex items-center bg-white border border-emerald-300 rounded-xl px-3 py-2 mt-2 focus-within:ring-2 focus-within:ring-emerald-500/20 shadow-sm animate-in fade-in duration-150">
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
                  <span className="text-lg font-black text-emerald-600">₹{totalPayable.toLocaleString('en-IN')}</span>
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
            disabled={processing}
            className="w-full rounded-xl bg-emerald-500 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {processing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                Connecting Secure Server...
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                {`Proceed to Cashfree Payment${totalPayable > 0 ? ` — ₹${totalPayable.toLocaleString('en-IN')}` : ''}`}
              </>
            )}
          </button>

          {/* Tax exemptions notice card */}
          <div className="border border-emerald-100 rounded-2xl bg-emerald-50/50 p-4 text-[10px] text-gray-600 leading-relaxed space-y-1">
            <p className="font-bold text-emerald-700 flex items-center gap-1">
              <Shield className="h-3.5 w-3.5" />
              Tax Benefit Information (Section 80G)
            </p>
            <p>
              Mahananda Social Welfare Foundation is registered under Section 12A and 80G of the Income Tax Act, 1961. All your contributions are eligible for a **50% Tax Exemption**. The donation receipt and 80G certificate will be sent directly to your registered email address `{email || '...'}` on verification.
            </p>
          </div>
        </form>

        {/* Right Column: Campaign Summary Card */}
        <div className="md:col-span-5 bg-gray-50 border border-gray-100 rounded-3xl p-6 space-y-6">
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Fundraising Campaign</h3>
          <div className="flex gap-4">
            <div className="aspect-[4/3] w-20 rounded-xl bg-gray-100 overflow-hidden shrink-0 border border-gray-200/50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={campaign?.images[0] || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=200&auto=format&fit=crop&q=60'}
                alt={campaign?.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-900 line-clamp-2 leading-snug">{campaign?.name}</h4>
              <p className="text-[10px] text-emerald-600 font-bold mt-1">{campaign?.category}</p>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Secure details */}
          <div className="space-y-4 text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-emerald-500 shrink-0" />
              <span>Verified Beneficiary (routed directly to bank account)</span>
            </div>
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-emerald-500 shrink-0" />
              <span>Encrypted Secure Payments (SSL Connection)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mock Sandbox Simulation Modal */}
      {showMockModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-6 animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
                <AlertTriangle className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Cashfree Payment Sandbox</h3>
              <p className="text-xs text-gray-500">
                The platform is running in **Mock Simulator Mode** because no Cashfree credentials were found in `.env`.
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
                  <span className="text-gray-400">Support HelpBank:</span>
                  <span className="text-gray-600">₹{(mockOrderDetails?.supportHelpbankAmount ?? supportHelpbank).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-100 pt-2">
                <span className="font-bold text-gray-900">Total Payable:</span>
                <span className="font-bold text-emerald-600">₹{(mockOrderDetails?.totalPayableAmount ?? totalPayable).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleMockSimulation(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-center text-xs font-bold text-white shadow-sm hover:bg-emerald-600 transition-all"
              >
                <CheckCircle2 className="h-4 w-4" />
                Simulate Success
              </button>
              <button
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

export default function DonateForm() {
  return (
    <Suspense fallback={
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-emerald-500 mx-auto"></div>
        <p className="text-sm text-gray-500 mt-4">Loading secure donation form...</p>
      </div>
    }>
      <DonateFormContent />
    </Suspense>
  );
}
