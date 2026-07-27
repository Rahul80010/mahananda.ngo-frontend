'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, Heart, ArrowRight, Activity, BookOpen, 
  AlertTriangle, Baby, PawPrint, ShieldAlert,
  Sparkles, ShieldCheck, Users, Calendar
} from 'lucide-react';
import { fetchCampaigns, fetchCMSContent, Campaign } from '../utils/api';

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
    documents: [{ name: 'medical_report.pdf', url: '#' }],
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
    story: 'Education is the only way out of poverty. Sunshine Orphanage provides shelter and school but our building was damaged in the monsoon. We need to raise funds to rebuild classrooms.',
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

const CATEGORIES = [
  { name: 'Medical', icon: Activity, color: 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100/50' },
  { name: 'Education', icon: BookOpen, color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100/50' },
  { name: 'Emergency', icon: AlertTriangle, color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100/50' },
  { name: 'Child Care', icon: Baby, color: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100/50' },
  { name: 'Animal Care', icon: PawPrint, color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100/50' },
  { name: 'Disaster Relief', icon: ShieldAlert, color: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100/50' },
];

export default function Home() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [featuredCampaign, setFeaturedCampaign] = useState<Campaign | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const [cmsHomepage, setCmsHomepage] = useState({
    heroTitle: "Empower Lives, Inspire Hope",
    heroSubtitle: "HelpBank connects you with individuals and communities who need your support. Start making an impact today through secure, direct crowdfunding.",
    aboutSummary: "HelpBank is a transparent, modern NGO platform designed to bridge the gap between kind donors and critical needs. 100% of your contributions reach campaigns directly, backed by verified medical and emergency documents.",
  });

  const [cmsTestimonials, setCmsTestimonials] = useState([
    {
      id: "1",
      name: "Dr. Ananya Rao",
      role: "Medical Volunteer",
      quote: "HelpBank has revolutionized how we secure funding for urgent surgeries. The speed of document validation and payment routing is unmatched.",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "2",
      name: "Rohan Mehta",
      role: "Education Donor",
      quote: "Contributing to child education is straightforward on HelpBank. I get clear updates and a digital receipt immediately. It's incredibly transparent.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80"
    }
  ]);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Load CMS content
        const homeCms = await fetchCMSContent('homepage');
        if (homeCms) setCmsHomepage(homeCms);
        
        const testCms = await fetchCMSContent('testimonials');
        if (testCms) setCmsTestimonials(testCms);

        // Load active campaigns
        const allCampaigns = await fetchCampaigns({ status: 'active' });
        
        if (allCampaigns && allCampaigns.length > 0) {
          setCampaigns(allCampaigns);
          const featured = allCampaigns.find(c => c.featured) || allCampaigns[0];
          setFeaturedCampaign(featured);
        } else {
          // Fallback to mock campaigns if database is empty
          setCampaigns(MOCK_CAMPAIGNS);
          setFeaturedCampaign(MOCK_CAMPAIGNS[0]);
        }
      } catch (error) {
        console.error('Failed to connect to backend, loading mock fallback data.', error);
        setCampaigns(MOCK_CAMPAIGNS);
        setFeaturedCampaign(MOCK_CAMPAIGNS[0]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/campaigns?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-white to-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                <Sparkles className="h-3.5 w-3.5" />
                Transparent Crowdfunding platform
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
                {cmsHomepage.heroTitle.split(' ').map((word, idx) => (
                  idx === 2 || idx === 3 ? (
                    <span key={idx} className="text-emerald-500 block sm:inline"> {word} </span>
                  ) : ` ${word} `
                ))}
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {cmsHomepage.heroSubtitle}
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto lg:mx-0 flex items-center bg-white border border-gray-200 rounded-2xl p-1.5 shadow-md shadow-gray-100 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all duration-200">
                <div className="flex items-center flex-grow pl-3 text-gray-400">
                  <Search className="h-5 w-5 mr-2 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search emergency, child care, medical..."
                    className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all shrink-0"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] w-full rounded-3xl bg-gray-100 shadow-xl overflow-hidden border border-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&auto=format&fit=crop&q=80"
                  alt="NGO fundraising campaign"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white border border-gray-100 rounded-2xl p-5 shadow-lg hidden sm:flex items-center gap-4 max-w-xs animate-bounce-slow">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 shrink-0">
                  <Heart className="h-6 w-6 fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">₹85.4 Lakhs+</h4>
                  <p className="text-xs text-gray-500">Raised in support of critical cases this month.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Browse Campaigns by Category</h2>
          <p className="text-sm sm:text-base text-gray-500">Pick a cause near to your heart and make an impact today.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={`/campaigns?category=${encodeURIComponent(cat.name)}`}
                className={`flex flex-col items-center justify-center border rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${cat.color}`}
              >
                <div className="mb-4">
                  <Icon className="h-8 w-8" />
                </div>
                <span className="text-sm font-bold text-gray-900">{cat.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Campaign Section */}
      {featuredCampaign && (
        <section className="bg-emerald-500/5 py-20 border-y border-emerald-500/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="aspect-[16/10] rounded-3xl bg-gray-100 shadow-lg overflow-hidden border border-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featuredCampaign.images[0] || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60'}
                    alt={featuredCampaign.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Featured Campaign
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight">
                  {featuredCampaign.name}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {featuredCampaign.description}
                </p>

                {/* Progress bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold text-gray-900">₹{featuredCampaign.raisedAmount.toLocaleString('en-IN')} <span className="font-normal text-gray-500">raised of ₹{featuredCampaign.targetAmount.toLocaleString('en-IN')}</span></span>
                    <span className="font-bold text-emerald-600">{featuredCampaign.progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                      style={{ width: `${featuredCampaign.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-2">
                  <Link
                    href={`/donate/${featuredCampaign.slug}`}
                    className="flex-grow sm:flex-grow-0 inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all hover:-translate-y-0.5"
                  >
                    Donate Now
                  </Link>
                  <Link
                    href={`/campaigns/${featuredCampaign.slug}`}
                    className="flex-grow sm:flex-grow-0 inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Campaigns Grid Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Active Fundraising Campaigns</h2>
            <p className="text-sm sm:text-base text-gray-500">Support a child, pay for critical surgery, or feed stray animals.</p>
          </div>
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-1 text-sm font-bold text-emerald-600 hover:text-emerald-700 group shrink-0"
          >
            View All Campaigns
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse bg-white border border-gray-100 rounded-3xl p-4 space-y-4">
                <div className="aspect-[16/10] bg-gray-200 rounded-2xl w-full" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="h-6 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded-full w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {campaigns.slice(0, 6).map((camp) => (
              <div 
                key={camp._id} 
                className="group flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-gray-200/60 transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-[16/10] w-full bg-gray-50 overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={camp.images[0] || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60'}
                    alt={camp.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-emerald-600 shadow-sm border border-gray-100/50">
                    {camp.category}
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-6 flex-grow flex flex-col space-y-4">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-1 leading-snug group-hover:text-emerald-600 transition-colors">
                    {camp.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed flex-grow">
                    {camp.description}
                  </p>

                  {/* Progress bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-gray-900">₹{camp.raisedAmount.toLocaleString('en-IN')} <span className="font-normal text-gray-400">raised</span></span>
                      <span className="font-bold text-emerald-600">{camp.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300" 
                        style={{ width: `${camp.progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 pt-1">
                      <span>Target: ₹{camp.targetAmount.toLocaleString('en-IN')}</span>
                      <span>Active</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="px-6 pb-6 pt-0 grid grid-cols-2 gap-4">
                  <Link
                    href={`/donate/${camp.slug}`}
                    className="inline-flex items-center justify-center rounded-xl bg-emerald-500 py-2.5 text-center text-xs font-bold text-white shadow-sm hover:bg-emerald-600 transition-all"
                  >
                    Donate
                  </Link>
                  <Link
                    href={`/campaigns/${camp.slug}`}
                    className="inline-flex items-center justify-center rounded-xl border border-gray-100 bg-white py-2.5 text-center text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* About Platform / Trust Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Why You Can Trust HelpBank</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {cmsHomepage.aboutSummary}
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Verified Medical Documents</h4>
                    <p className="text-xs text-gray-500">Every medical and rescue report is verified before publish.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 shrink-0">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">100% Direct Disbursement</h4>
                    <p className="text-xs text-gray-500">Funds are routed securely to hospital or beneficiary accounts.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {cmsTestimonials.map((test) => (
                <div key={test.id} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col justify-between space-y-6">
                  <p className="text-sm italic text-gray-500 leading-relaxed">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={test.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
                      alt={test.name}
                      className="h-10 w-10 rounded-full object-cover bg-gray-100"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{test.name}</h4>
                      <p className="text-xs text-gray-400">{test.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
