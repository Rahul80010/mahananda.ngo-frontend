'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ArrowLeft, Calendar, FileText, Share2, Heart, 
  Users, CheckCircle2, Copy, MessageCircle, 
  AlertCircle, CreditCard
} from 'lucide-react';
import QuickDonateModal from '../../../components/QuickDonateModal';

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
import { fetchCampaignBySlug, Campaign, Donation } from '../../../utils/api';

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    _id: 'mock-1',
    name: 'Help Baby Aarav Beat Acute Leukemia',
    slug: 'help-baby-aarav-beat-acute-leukemia',
    description: '3-year-old Aarav needs an urgent bone marrow transplant to fight blood cancer. Please help save his life.',
    story: 'Baby Aarav was diagnosed with Leukemia last month. His family has exhausted all savings and requires ₹10 Lakhs immediately for chemotherapy and transplant surgery.\n\nHe has already gone through three painful cycles of chemotherapy, but the doctors advise that a bone marrow transplant is the only permanent solution. The father works as a delivery boy and the mother is a homemaker. They are running out of resources.\n\nYour small support can give Aarav a second chance at life. All funds raised will be directly disbursed to the medical center handling his transplant.',
    category: 'Medical',
    targetAmount: 1000000,
    raisedAmount: 680000,
    progress: 68,
    images: ['https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&auto=format&fit=crop&q=60'],
    documents: [
      { name: 'medical_report_aarav.pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
      { name: 'hospital_admission_receipt.pdf', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' }
    ],
    status: 'active',
    featured: true,
    startDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-2',
    name: 'Rebuild Classrooms at Sunshine Orphanage',
    slug: 'rebuild-classrooms-at-sunshine-orphanage',
    description: 'Help us repair the classrooms, buy textbooks, and build a safe computer lab for 120 underprivileged kids.',
    story: 'Education is the only way out of poverty. Sunshine Orphanage provides shelter and school but our building was damaged in the monsoon. We need to raise funds to rebuild classrooms.\n\nWe need to purchase cement, bricks, and paint to fix the leaking ceiling. In addition, we hope to restock our library with 200 new textbooks and install 5 computer systems for basic digital literacy.\n\nPlease share this campaign with your family and help rebuild their future.',
    category: 'Education',
    targetAmount: 500000,
    raisedAmount: 220000,
    progress: 44,
    images: ['https://images.unsplash.com/photo-1588072432836-e10032774350?w=800&auto=format&fit=crop&q=60'],
    documents: [],
    status: 'active',
    featured: false,
    startDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-3',
    name: 'Rescue Stray Animals & Feed Shelter Dogs',
    slug: 'rescue-stray-animals-and-feed-shelter-dogs',
    description: 'Provide food, emergency surgeries, and winter blankets for 150+ rescued street dogs and cats.',
    story: 'Stray Paws Shelter has been rescuing hit-and-run stray animals. We are running low on dog food and medicine supplies. Help us continue our rescue mission.',
    category: 'Animal Care',
    targetAmount: 300000,
    raisedAmount: 195000,
    progress: 65,
    images: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&auto=format&fit=crop&q=60'],
    documents: [],
    status: 'active',
    featured: false,
    startDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: 'mock-4',
    name: 'Assam Flood Emergency Rescue Ration Kits',
    slug: 'assam-flood-emergency-rescue-ration-kits',
    description: 'Disaster response team delivering dry foods, clean drinking water, and hygiene kits to displaced flood victims.',
    story: 'Heavy floods in Assam have displaced thousands of families. Our volunteers are on the ground providing hot meals and rescue aid. We need support to scale relief distribution.',
    category: 'Disaster Relief',
    targetAmount: 1500000,
    raisedAmount: 1120000,
    progress: 75,
    images: ['https://images.unsplash.com/photo-1547683905-f686c993aae5?w=800&auto=format&fit=crop&q=60'],
    documents: [],
    status: 'active',
    featured: false,
    startDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const MOCK_DONORS: Donation[] = [
  { _id: 'd1', campaignId: 'mock-1', donorName: 'Amit Sharma', email: 'a@example.com', phone: '', amount: 5000, status: 'success', anonymous: false, orderId: '', createdAt: new Date(Date.now() - 3600000).toISOString() },
  { _id: 'd2', campaignId: 'mock-1', donorName: 'Anonymous Donor', email: 'b@example.com', phone: '', amount: 1000, status: 'success', anonymous: true, orderId: '', createdAt: new Date(Date.now() - 7200000).toISOString() },
  { _id: 'd3', campaignId: 'mock-1', donorName: 'Priya Patel', email: 'p@example.com', phone: '', amount: 2500, status: 'success', anonymous: false, orderId: '', createdAt: new Date(Date.now() - 86400000).toISOString() }
];

export default function CampaignDetails() {
  const { slug } = useParams();
  const router = useRouter();

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [recentDonors, setRecentDonors] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [copySuccess, setCopySuccess] = useState(false);

  // Donation widget state
  const [donationAmount, setDonationAmount] = useState('1000');
  const [customAmount, setCustomAmount] = useState('');
  const [quickModalOpen, setQuickModalOpen] = useState(false);

  const suggestedAmounts = ['500', '1000', '2500', '5000'];

  useEffect(() => {
    if (!slug) return;

    const loadCampaignDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchCampaignBySlug(slug as string);
        if (data && data.campaign) {
          setCampaign(data.campaign);
          setRecentDonors(data.recentDonors || []);
        } else {
          // Local fallback matching slug
          const found = MOCK_CAMPAIGNS.find(c => c.slug === slug);
          if (found) {
            setCampaign(found);
            setRecentDonors(MOCK_DONORS);
          }
        }
      } catch (error) {
        console.error('Failed to load campaign, fetching mock details.', error);
        const found = MOCK_CAMPAIGNS.find(c => c.slug === slug);
        if (found) {
          setCampaign(found);
          setRecentDonors(MOCK_DONORS);
        }
      } finally {
        setLoading(false);
      }
    };

    loadCampaignDetails();
  }, [slug]);

  const handleAmountSelect = (amount: string) => {
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setDonationAmount('');
  };

  const handleProceedToDonate = () => {
    const finalAmount = customAmount ? parseFloat(customAmount) : parseFloat(donationAmount);
    if (!finalAmount || isNaN(finalAmount) || finalAmount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }
    router.push(`/donate/${campaign?.slug}?amount=${finalAmount}`);
  };

  const getCampaignCause = (category?: string) => {
    switch (category) {
      case 'Medical':
        return 'Medical / Healthcare Support';
      case 'Education':
        return 'Education / Student Support';
      case 'Animal Care':
        return 'Animal / Veterinary Support';
      case 'Child Care':
        return 'Personal / Family Help';
      default:
        return 'General Donation';
    }
  };

  const handleInstantDonate = () => {
    const finalAmount = customAmount ? parseFloat(customAmount) : parseFloat(donationAmount);
    if (!finalAmount || isNaN(finalAmount) || finalAmount <= 0) {
      alert('Please enter a valid donation amount');
      return;
    }
    setQuickModalOpen(true);
  };

  const copyToClipboard = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const getShareUrl = (platform: string) => {
    if (typeof window === 'undefined') return '#';
    const text = `Please support this noble cause: ${campaign?.name}`;
    const url = encodeURIComponent(window.location.href);
    
    switch (platform) {
      case 'whatsapp':
        return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}%20${url}`;
      case 'facebook':
        return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
      case 'twitter':
        return `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
      default:
        return '#';
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-40">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-teal-500 border-r-2 border-teal-500 mx-auto"></div>
          <p className="text-sm text-gray-500">Loading campaign details...</p>
        </div>
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="flex-grow mx-auto max-w-7xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-black text-gray-900">Campaign Not Found</h2>
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          The campaign you are looking for might have been archived or deleted.
        </p>
        <Link
          href="/campaigns"
          className="inline-flex items-center justify-center rounded-xl bg-teal-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-600 transition-all"
        >
          View Active Campaigns
        </Link>
      </div>
    );
  }

  const remainingAmount = Math.max(0, campaign.targetAmount - campaign.raisedAmount);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="mb-6">
        <Link href="/campaigns" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-500 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Campaigns
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Campaign Media and Story */}
        <div className="lg:col-span-8 space-y-10">
          {/* Main Title & Category Badge */}
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-md bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-600 border border-teal-100">
              {campaign.category}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight">
              {campaign.name}
            </h1>
          </div>

          {/* Large Image Card */}
          <div className="aspect-[16/9] w-full rounded-3xl bg-gray-100 overflow-hidden shadow-md border border-gray-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={campaign.images[0] || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60'}
              alt={campaign.name}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Full Story Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
              <Heart className="h-5 w-5 text-teal-500 fill-teal-500/20" />
              Campaign Story
            </h3>
            <div className="text-sm leading-relaxed text-gray-600 space-y-4 whitespace-pre-wrap">
              {campaign.story}
            </div>
          </div>

          {/* Verified Documents Section */}
          {campaign.documents && campaign.documents.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-teal-500" />
                Verified Legal Documents
              </h3>
              <p className="text-xs text-gray-400">
                These medical bills, ID credentials, or legal authorizations have been scanned and verified by the Mahananda Foundation NGO inspection board.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {campaign.documents.map((doc, idx) => (
                  <a
                    key={idx}
                    href={doc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-gray-200 rounded-2xl p-4 bg-white hover:bg-teal-50/20 hover:border-teal-200 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 shrink-0">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div className="max-w-[150px] sm:max-w-[200px]">
                        <h4 className="text-xs font-bold text-gray-900 truncate">{doc.name}</h4>
                        <p className="text-[10px] text-gray-400">PDF Document</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-teal-600 group-hover:underline">View File</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Donation Panel & Stats */}
        <div className="lg:col-span-4 space-y-8">
          {/* Tracker Card */}
          <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6 sticky top-24">
            
            {/* Fundraising Metrics */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">₹{campaign.raisedAmount.toLocaleString('en-IN')}</h2>
                  <p className="text-xs text-gray-400">raised of ₹{campaign.targetAmount.toLocaleString('en-IN')} goal</p>
                </div>
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-600 border border-teal-100">
                  {campaign.progress}%
                </span>
              </div>
              <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-teal-500 rounded-full transition-all duration-500" 
                  style={{ width: `${campaign.progress}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-4 text-xs text-gray-500">
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900">₹{remainingAmount.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-gray-400">Remaining Amount</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-gray-900">{recentDonors.length} contributions</p>
                  <p className="text-[10px] text-gray-400">Donation Count</p>
                </div>
              </div>
            </div>

            {/* Donation Widget */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h4 className="text-sm font-bold text-gray-900">Choose Donation Amount</h4>
              
              {/* Preset buttons */}
              <div className="grid grid-cols-4 gap-2">
                {suggestedAmounts.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleAmountSelect(amount)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                      donationAmount === amount
                        ? 'bg-teal-500 text-white border-teal-500'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    ₹{amount}
                  </button>
                ))}
              </div>

              {/* Custom Input */}
              <div className="relative flex items-center bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white focus-within:border-teal-500 transition-all duration-200">
                <span className="text-sm font-bold text-gray-400 mr-1.5">₹</span>
                <input
                  type="number"
                  placeholder="Enter Custom Amount"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className="w-full bg-transparent text-sm font-bold text-gray-800 outline-none placeholder-gray-400"
                />
              </div>

              {/* Submit Buttons */}
              <div className="space-y-2.5">
                <button
                  onClick={handleInstantDonate}
                  className="w-full rounded-xl bg-teal-500 py-3.5 text-center text-sm font-bold text-white shadow-md shadow-teal-500/10 hover:bg-teal-600 hover:shadow-lg hover:shadow-teal-500/20 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  Instant Donate via Razorpay
                </button>
                <button
                  onClick={handleProceedToDonate}
                  className="w-full rounded-xl border border-teal-200 bg-teal-50/50 py-2.5 text-center text-xs font-bold text-teal-700 hover:bg-teal-50 transition-all duration-200"
                >
                  Full Checkout (Monthly / Custom Tip / 80G Details)
                </button>
              </div>
            </div>

            {/* Share Campaign Buttons */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1">
                <Share2 className="h-4 w-4 text-gray-400" />
                Share Campaign
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {/* Whatsapp */}
                <a
                  href={getShareUrl('whatsapp')}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center justify-center rounded-xl bg-teal-50 hover:bg-teal-100 text-teal-600 transition-colors"
                  title="Share on WhatsApp"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                </a>

                {/* Facebook */}
                <a
                  href={getShareUrl('facebook')}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center justify-center rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                  title="Share on Facebook"
                >
                  <FacebookIcon className="h-5 w-5 fill-current" />
                </a>

                {/* Twitter */}
                <a
                  href={getShareUrl('twitter')}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center justify-center rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-600 transition-colors"
                  title="Share on Twitter"
                >
                  <TwitterIcon className="h-5 w-5 fill-current" />
                </a>

                {/* Copy Link */}
                <button
                  onClick={copyToClipboard}
                  className="flex h-10 items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 transition-colors"
                  title="Copy link"
                >
                  {copySuccess ? (
                    <span className="text-[10px] font-bold text-teal-600">Copied!</span>
                  ) : (
                    <Copy className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Recent Donors list */}
            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h4 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-gray-400" />
                Recent Donors ({recentDonors.length})
              </h4>
              
              {recentDonors.length === 0 ? (
                <p className="text-xs text-gray-400 italic">No donations yet. Be the first to contribute!</p>
              ) : (
                <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
                  {recentDonors.map((don) => (
                    <div key={don._id} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center font-bold text-[10px]">
                          {don.anonymous ? 'A' : don.donorName[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{don.anonymous ? 'Anonymous Donor' : don.donorName}</p>
                          <p className="text-[10px] text-gray-400">{new Date(don.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <span className="font-bold text-gray-900">₹{don.amount.toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
      <QuickDonateModal
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        defaultAmount={customAmount || donationAmount || '1000'}
        defaultCause={getCampaignCause(campaign.category)}
        campaignId={campaign._id.startsWith('mock-') ? 'general' : campaign._id}
        campaignSlug={campaign.slug}
        campaignName={campaign.name}
      />
    </div>
  );
}
