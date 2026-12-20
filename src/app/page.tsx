'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Search, Heart, ArrowRight, Activity, BookOpen, 
  AlertTriangle, Baby, PawPrint, ShieldAlert,
  Sparkles, ShieldCheck, Users, Calendar,
  ChevronLeft, ChevronRight, HeartHandshake, CreditCard
} from 'lucide-react';
import { fetchCampaigns, fetchCMSContent, Campaign } from '../utils/api';
import QuickDonateModal from '../components/QuickDonateModal';
import { CAUSE_OPTIONS } from '../utils/razorpay';

const HERO_SLIDES = [
  {
    id: 1,
    tag: "Emergency Healthcare Support",
    title: "Save Precious Lives With Urgent Medical Aid",
    subtitle: "Help families and children struggling with critical surgery and cancer treatment costs. 100% of your aid reaches verified hospitals directly.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1600&auto=format&fit=crop&q=80",
    primaryCtaText: "Donate to Medical Cases",
    primaryCtaLink: "/campaigns?category=Medical",
    secondaryCtaText: "Apply for Medical Help",
    secondaryCtaLink: "/apply-for-help",
    statBadge: "₹85.4 Lakhs+ Raised for Medical Care"
  },
  {
    id: 2,
    tag: "Child Education & Equal Opportunity",
    title: "Empower Young Minds to Complete Their Education",
    subtitle: "Help underprivileged students and orphanages afford school tuition, books, and computer labs so no child is left behind.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600&auto=format&fit=crop&q=80",
    primaryCtaText: "Support Child Education",
    primaryCtaLink: "/campaigns?category=Education",
    secondaryCtaText: "Apply for Student Grant",
    secondaryCtaLink: "/apply-for-help",
    statBadge: "3,500+ Children Enrolled in Schools"
  },
  {
    id: 3,
    tag: "Emergency Relief & Humanitarian Response",
    title: "Delivering Urgent Food, Clean Water & Shelter Kits",
    subtitle: "Rapid ground response providing emergency ration boxes and medical relief to families displaced by floods and natural crises.",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=1600&auto=format&fit=crop&q=80",
    primaryCtaText: "Donate to Emergency Relief",
    primaryCtaLink: "/campaigns?category=Disaster%20Relief",
    secondaryCtaText: "Request Emergency Aid",
    secondaryCtaLink: "/apply-for-help",
    statBadge: "15,000+ Rations Distributed"
  },
  {
    id: 4,
    tag: "Animal Rescue & Veterinary Care",
    title: "Voice for the Voiceless: Emergency Care for Strays",
    subtitle: "Provide food, winter shelter, and urgent veterinary surgery for injured street dogs and abandoned shelter animals.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=1600&auto=format&fit=crop&q=80",
    primaryCtaText: "Feed & Treat Animals",
    primaryCtaLink: "/campaigns?category=Animal%20Care",
    secondaryCtaText: "Apply for Animal Rescue",
    secondaryCtaLink: "/apply-for-help",
    statBadge: "800+ Rescues & Surgeries Completed"
  }
];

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

const CATEGORIES = [
  { name: 'Medical', icon: Activity, color: 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100/50' },
  { name: 'Education', icon: BookOpen, color: 'bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100/50' },
  { name: 'Emergency', icon: AlertTriangle, color: 'bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-100/50' },
  { name: 'Child Care', icon: Baby, color: 'bg-purple-50 text-purple-600 border-purple-100 hover:bg-purple-100/50' },
  { name: 'Animal Care', icon: PawPrint, color: 'bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100/50' },
  { name: 'Disaster Relief', icon: ShieldAlert, color: 'bg-teal-50 text-teal-600 border-teal-100 hover:bg-teal-100/50' },
];

export default function Home() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [featuredCampaign, setFeaturedCampaign] = useState<Campaign | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  // Instant Quick Donate bar state
  const [quickAmount, setQuickAmount] = useState('1000');
  const [quickCause, setQuickCause] = useState('General Donation');
  const [quickModalOpen, setQuickModalOpen] = useState(false);

  // Hero Slider states
  const [heroSlides, setHeroSlides] = useState(HERO_SLIDES);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const [cmsHomepage, setCmsHomepage] = useState({
    heroTitle: "Empower Lives, Inspire Hope",
    heroSubtitle: "Mahananda Foundation connects you with individuals and communities who need your support. Start making an impact today through secure, direct crowdfunding.",
    aboutSummary: "Mahananda Foundation is a transparent, modern NGO platform designed to bridge the gap between kind donors and critical needs. 100% of your contributions reach campaigns directly, backed by verified medical and emergency documents.",
  });

  const [cmsTestimonials, setCmsTestimonials] = useState([
    {
      id: "1",
      name: "Dr. Ananya Rao",
      role: "Medical Volunteer",
      quote: "Mahananda Foundation has revolutionized how we secure funding for urgent surgeries. The speed of document validation and payment routing is unmatched.",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "2",
      name: "Rohan Mehta",
      role: "Education Donor",
      quote: "Contributing to child education is straightforward on Mahananda Foundation. I get clear updates and a digital receipt immediately. It's incredibly transparent.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80"
    }
  ]);

  // Auto-advance slider every 5 seconds unless hovered
  useEffect(() => {
    if (isHovered || heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isHovered, heroSlides.length]);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        // Load CMS content
        const homeCms = await fetchCMSContent('homepage');
        if (homeCms) setCmsHomepage(homeCms);
        
        const testCms = await fetchCMSContent('testimonials');
        if (testCms) setCmsTestimonials(testCms);

        const slidesCms = await fetchCMSContent('hero_slides');
        if (slidesCms && Array.isArray(slidesCms) && slidesCms.length > 0) {
          setHeroSlides(slidesCms);
        }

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
      {/* ═══════════════════════════════════════════════
          HERO CAROUSEL SLIDER (TOP OF HOME PAGE)
          ═══════════════════════════════════════════════ */}
      <section 
        className="relative w-full bg-gray-950 text-white overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Slides Track */}
        <div className="relative h-[500px] sm:h-[560px] lg:h-[620px] w-full">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id || idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Background Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover object-center"
              />
              {/* Deep Teal & Slate Gradient Overlays for High Text Contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-950/95 via-slate-950/80 to-slate-900/35 lg:to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/30" />

              {/* Slide Content */}
              <div className="relative z-20 mx-auto max-w-7xl h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
                <div className="max-w-2xl space-y-6">
                  {/* Tag badge */}
                  <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 border border-amber-400/35 px-4 py-1.5 text-xs font-bold text-amber-300 backdrop-blur-md">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span>{slide.tag}</span>
                  </div>

                  {/* Title */}
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight drop-shadow-md">
                    {slide.title}
                  </h1>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl drop-shadow-sm font-medium">
                    {slide.subtitle}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={slide.primaryCtaLink}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-amber-500/25 hover:bg-amber-400 hover:shadow-xl hover:shadow-amber-500/35 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <span>{slide.primaryCtaText}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={slide.secondaryCtaLink}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md px-6 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <HeartHandshake className="h-4 w-4 text-amber-400" />
                      <span>{slide.secondaryCtaText}</span>
                    </Link>
                  </div>

                  {/* Impact Stat Badge */}
                  <div className="pt-2">
                    <div className="inline-flex items-center gap-2.5 rounded-full bg-teal-950/70 border border-teal-400/25 px-4 py-2 text-xs font-semibold text-teal-100 backdrop-blur-md">
                      <Heart className="h-4 w-4 text-amber-400 fill-amber-400 shrink-0" />
                      <span>{slide.statBadge}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Previous & Next Control Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-md hover:bg-teal-500 hover:border-teal-500 transition-all shadow-lg hover:scale-105"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 border border-white/20 text-white backdrop-blur-md hover:bg-teal-500 hover:border-teal-500 transition-all shadow-lg hover:scale-105"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Slide Indicators / Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/40 border border-white/10 backdrop-blur-md px-4 py-2 rounded-full">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 transition-all duration-300 rounded-full ${
                idx === currentSlide
                  ? 'w-8 bg-teal-400'
                  : 'w-2.5 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FLOATING QUICK SEARCH BAR (BELOW SLIDER)
          ═══════════════════════════════════════════════ */}
      <section className="relative z-20 -mt-7 mx-auto max-w-4xl px-4 sm:px-6 w-full">
        <form 
          onSubmit={handleSearchSubmit}
          className="flex items-center bg-white border border-gray-200/80 rounded-2xl p-2 shadow-xl shadow-gray-200/50 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:border-teal-500 transition-all"
        >
          <div className="flex items-center flex-grow pl-3 text-gray-400">
            <Search className="h-5 w-5 mr-3 shrink-0 text-teal-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search emergency cases, child heart surgery, student fees, cancer care..."
              className="w-full text-sm font-medium text-gray-800 placeholder-gray-400 outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-teal-500 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-teal-600 transition-all shrink-0"
          >
            Search Campaigns
          </button>
        </form>
      </section>

      {/* ═══════════════════════════════════════════════
          INSTANT QUICK DONATE BAR (RAZORPAY)
          ═══════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 w-full">
        <div className="rounded-3xl bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-lg text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/30 px-3 py-1 text-[11px] font-bold text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              80G Tax Exempt • Instant Razorpay Checkout
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">Make an Instant Contribution Today</h2>
            <p className="text-xs sm:text-sm text-teal-100/90">
              Support urgent medical aid, child education, farmer relief, or family welfare via UPI, QR, Cards, or Netbanking.
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              {['500', '1000', '2500', '5000'].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setQuickAmount(amt)}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    quickAmount === amt
                      ? 'bg-amber-400 text-slate-950 border-amber-400 shadow-md'
                      : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                  }`}
                >
                  ₹{Number(amt).toLocaleString('en-IN')}
                </button>
              ))}
            </div>

            <div className="flex items-center bg-white/10 border border-white/25 rounded-xl px-3 py-2 w-full sm:w-32">
              <span className="text-xs font-bold text-teal-200 mr-1.5">₹</span>
              <input
                type="number"
                min="1"
                value={quickAmount}
                onChange={(e) => setQuickAmount(e.target.value)}
                aria-label="Custom quick donation amount"
                className="w-full bg-transparent text-xs font-bold text-white outline-none placeholder-teal-200/70"
                placeholder="Amount"
              />
            </div>

            <select
              value={quickCause}
              onChange={(e) => setQuickCause(e.target.value)}
              aria-label="Select donation cause"
              className="bg-white/10 border border-white/25 rounded-xl px-3 py-2.5 text-xs font-bold text-white outline-none cursor-pointer"
            >
              {CAUSE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="text-slate-900">
                  {opt.value}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setQuickModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg hover:bg-amber-400 transition-all shrink-0"
            >
              <CreditCard className="h-4 w-4" />
              Donate Now
            </button>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CATEGORY SECTION
          ═══════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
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

      {/* ═══════════════════════════════════════════════
          FEATURED CAMPAIGN SECTION
          ═══════════════════════════════════════════════ */}
      {featuredCampaign && (
        <section className="bg-teal-500/5 py-20 border-y border-teal-500/10">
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
                <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">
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
                    <span className="font-bold text-teal-600">{featuredCampaign.progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-teal-500 rounded-full transition-all duration-500" 
                      style={{ width: `${featuredCampaign.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex gap-4 pt-2">
                  <Link
                    href={`/donate/${featuredCampaign.slug}`}
                    className="flex-grow sm:flex-grow-0 inline-flex items-center justify-center rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-teal-600 transition-all hover:-translate-y-0.5"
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

      {/* ═══════════════════════════════════════════════
          ACTIVE CAMPAIGNS GRID SECTION
          ═══════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-3">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Active Fundraising Campaigns</h2>
            <p className="text-sm sm:text-base text-gray-500">Support a child, pay for critical surgery, or feed stray animals.</p>
          </div>
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-1 text-sm font-bold text-teal-600 hover:text-teal-700 group shrink-0"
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
      </section>

      {/* ═══════════════════════════════════════════════
          ABOUT PLATFORM / TRUST SECTION
          ═══════════════════════════════════════════════ */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Why You Can Trust Mahananda Foundation</h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {cmsHomepage.aboutSummary}
              </p>
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-600 shrink-0">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-900">Verified Medical Documents</h4>
                    <p className="text-xs text-gray-500">Every medical and rescue report is verified before publish.</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-100 text-teal-600 shrink-0">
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
      <QuickDonateModal
        isOpen={quickModalOpen}
        onClose={() => setQuickModalOpen(false)}
        defaultAmount={quickAmount || '1000'}
        defaultCause={quickCause}
      />
    </div>
  );
}
