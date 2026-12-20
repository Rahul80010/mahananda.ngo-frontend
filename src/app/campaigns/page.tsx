'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, Heart, SlidersHorizontal, ArrowLeft, CreditCard } from 'lucide-react';
import { fetchCampaigns, Campaign } from '../../utils/api';
import QuickDonateModal from '../../components/QuickDonateModal';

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
    startDate: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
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
    startDate: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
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
    startDate: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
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
    startDate: '2026-01-01T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
  }
];

const CATEGORIES = ['All', 'Medical', 'Education', 'Emergency', 'Child Care', 'Animal Care', 'Disaster Relief'];

function CampaignsListContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filteredCampaigns, setFilteredCampaigns] = useState<Campaign[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [quickDonateOpen, setQuickDonateOpen] = useState(false);

  // Initialize filters from URL query parameters
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
    if (searchParam) {
      setSearchQuery(searchParam);
    }
  }, [searchParams]);

  // Load campaigns from backend or fallback
  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        setLoading(true);
        const data = await fetchCampaigns({ status: 'active' });
        if (data && data.length > 0) {
          setCampaigns(data);
        } else {
          setCampaigns(MOCK_CAMPAIGNS);
        }
      } catch (error) {
        console.error('Failed to load campaigns, loading mock data', error);
        setCampaigns(MOCK_CAMPAIGNS);
      } finally {
        setLoading(false);
      }
    };
    loadCampaigns();
  }, []);

  // Filter campaigns locally as the user interacts with the UI
  useEffect(() => {
    let result = campaigns;

    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter(c => c.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        c => c.name.toLowerCase().includes(query) || 
             c.description.toLowerCase().includes(query)
      );
    }

    setFilteredCampaigns(result);
  }, [selectedCategory, searchQuery, campaigns]);

  const updateQueryParams = (category: string, search: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    router.push(`/campaigns?${params.toString()}`, { scroll: false });
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    updateQueryParams(category, searchQuery);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    updateQueryParams(selectedCategory, e.target.value);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="mb-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-500 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Header Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 text-center md:text-left">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">Support Verified Campaigns</h1>
          <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
            Browse through urgent healthcare cases, emergency disaster reliefs, animal treatments, and education funds. Make a difference with a secure Razorpay donation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setQuickDonateOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-teal-700 transition-all shrink-0 self-center md:self-auto"
        >
          <CreditCard className="h-4 w-4" />
          Donate to General Welfare Fund
        </button>
      </div>

      {/* Search and Category Filter Section */}
      <div className="flex flex-col gap-6 mb-12">
        {/* Search Input */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative w-full md:max-w-md flex items-center bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:border-teal-500 transition-all duration-200">
            <Search className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search by campaign name or description..."
              className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none"
            />
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
            <SlidersHorizontal className="h-4 w-4 text-teal-500" />
            <span>Showing {filteredCampaigns.length} campaigns</span>
          </div>
        </div>

        {/* Category Chips Scrollbar */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold border transition-all duration-200 shrink-0 ${
                selectedCategory === cat
                  ? 'bg-teal-500 text-white border-teal-500 shadow-md shadow-teal-500/10'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Campaigns Listing Grid */}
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
      ) : filteredCampaigns.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 border border-dashed border-gray-200 rounded-3xl space-y-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-500">
            <Heart className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-gray-900">No campaigns found</h3>
          <p className="text-sm text-gray-500 max-w-sm mx-auto">
            We couldn&apos;t find any campaigns matching your filters. Try selecting a different category or search term.
          </p>
          <button
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); router.push('/campaigns'); }}
            className="rounded-xl bg-teal-500 px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-teal-600 transition-all"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCampaigns.map((camp) => (
            <div 
              key={camp._id} 
              className="group flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-gray-200/60 transition-all duration-300 animate-in fade-in zoom-in-95 duration-200"
            >
              {/* Image */}
              <div className="aspect-[16/10] w-full bg-gray-50 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={camp.images[0] || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=60'}
                  alt={camp.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-teal-600 shadow-sm border border-gray-100/50">
                  {camp.category}
                </div>
              </div>

              {/* Info Content */}
              <div className="p-6 flex-grow flex flex-col space-y-4">
                <h3 className="text-lg font-bold text-gray-900 line-clamp-1 leading-snug group-hover:text-teal-600 transition-colors">
                  {camp.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed flex-grow">
                  {camp.description}
                </p>

                {/* Progress bar */}
                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-bold text-gray-900">₹{camp.raisedAmount.toLocaleString('en-IN')} <span className="font-normal text-gray-400">raised</span></span>
                    <span className="font-bold text-teal-600">{camp.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-teal-500 rounded-full transition-all duration-300" 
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
                  className="inline-flex items-center justify-center rounded-xl bg-teal-500 py-2.5 text-center text-xs font-bold text-white shadow-sm hover:bg-teal-600 transition-all"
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
      <QuickDonateModal
        isOpen={quickDonateOpen}
        onClose={() => setQuickDonateOpen(false)}
        defaultAmount="1000"
        defaultCause="General Donation"
      />
    </div>
  );
}

export default function Campaigns() {
  return (
    <Suspense fallback={
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-teal-500 mx-auto"></div>
        <p className="text-sm text-gray-500 mt-4">Loading campaigns...</p>
      </div>
    }>
      <CampaignsListContent />
    </Suspense>
  );
}
