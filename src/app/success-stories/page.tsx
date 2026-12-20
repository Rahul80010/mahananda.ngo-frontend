'use client';

import React, { useState } from 'react';
import { Sparkles, Trophy, Users, Heart, ArrowUpRight, CreditCard } from 'lucide-react';
import Link from 'next/link';
import QuickDonateModal from '../../components/QuickDonateModal';

const STORY_CAUSE_MAP: Record<string, string> = {
  'Women Empowerment': 'Women & Family Support',
  'Farmer Support': 'Farmer Support',
  'Youth Skill & Startup Funding': 'Business / Startup Support',
};

interface Story {
  id: string;
  name: string;
  category: string;
  tagline: string;
  image: string;
  before: string;
  after: string;
  impactCreated: string;
  metrics: { label: string; value: string };
}

const STORIES: Story[] = [
  {
    id: 'savita-devi',
    name: 'Savita Devi',
    category: 'Women Empowerment',
    tagline: 'From distressed widow to independent boutique owner.',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&auto=format&fit=crop&q=80',
    before: 'Struggling widowed mother of three in rural Gaya, Bihar. Lacked consistent income and relied on occasional manual farm work, earning less than ₹3,000 a month.',
    after: 'Established a flourishing tailoring workshop. She now designs custom ethnic clothes for local retailers, earning a steady income of ₹16,000+ a month and sponsoring her children\'s schooling.',
    impactCreated: 'Gifted an industrial sewing machine kit, tailored craft fabrics, and sponsored 3 months of advanced design and business literacy classes.',
    metrics: { label: 'Monthly Income Increase', value: '5.3x' }
  },
  {
    id: 'baldev-singh',
    name: 'Farmer Baldev Singh',
    category: 'Farmer Support',
    image: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?w=600&auto=format&fit=crop&q=80',
    tagline: 'Halving water irrigation costs with off-grid solar borewells.',
    before: 'Farming dry land in Bathinda, Punjab, utilizing high-cost rented diesel water pumps. More than 60% of crop earnings were drained back into fuel costs.',
    after: 'Subsidized off-grid solar-powered pump set deployed on his land. Input costs reduced by 75% and farm yield doubled due to timely, reliable drip-watering.',
    impactCreated: 'Sponored solar pump set deployment, borewell assistance, and organic fertilizer starter voucher.',
    metrics: { label: 'Input Cost Saved', value: '75%' }
  },
  {
    id: 'kartik-ram',
    name: 'Kartik Ram',
    category: 'Youth Skill & Startup Funding',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=80',
    tagline: 'Unemployed graduate launching village electronic hub.',
    before: 'ITI diploma graduate in electrical work who remained unemployed for 2 years due to lack of local job openings in his village near Jabalpur.',
    after: 'Runs "Ram Digital Services", a busy kiosk repairing household appliances, solar controllers, and smartphones for 4 nearby rural blocks.',
    impactCreated: 'Certified vocational electronics repair workshop training, free startup toolkit bag, and ₹20,000 micro-seed kiosk grant.',
    metrics: { label: 'Local Wards Served', value: '4 Blocks' }
  }
];

export default function SuccessStories() {
  const [sponsorStory, setSponsorStory] = useState<Story | null>(null);
  return (
    <div className="w-full pb-20 bg-slate-50/50">
      {/* Header Banner */}
      <section className="bg-teal-500/5 py-20 border-b border-teal-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1 text-xs font-bold text-teal-600">
            <Trophy className="h-4 w-4" />
            Impact Stories
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Success Stories of Real Change</h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See how small, direct contributions and vocational training have helped families, micro-entrepreneurs, and farmers lift themselves out of distress.
          </p>
        </div>
      </section>

      {/* Stories list */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 gap-12">
          {STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Image Col (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gray-100 bg-gray-50 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={story.image}
                    alt={story.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-4 left-4 rounded-lg bg-teal-500 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                    {story.category}
                  </div>
                </div>
                {/* Metric badge */}
                <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4 flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-600">{story.metrics.label}:</span>
                  <span className="font-black text-teal-600 text-sm">{story.metrics.value}</span>
                </div>
              </div>

              {/* Text content Col (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-gray-900">{story.name}</h2>
                  <p className="text-xs text-teal-600 font-bold uppercase tracking-wide">{story.tagline}</p>
                </div>

                {/* Before / After box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-b border-gray-50 py-6 text-xs leading-relaxed">
                  <div className="space-y-2">
                    <span className="inline-flex rounded bg-red-50 text-red-600 font-bold px-1.5 py-0.5 text-[9px] uppercase tracking-wide border border-red-100">
                      Before Situation
                    </span>
                    <p className="text-gray-500">{story.before}</p>
                  </div>
                  <div className="space-y-2">
                    <span className="inline-flex rounded bg-teal-50 text-teal-600 font-bold px-1.5 py-0.5 text-[9px] uppercase tracking-wide border border-teal-100">
                      After Recovery
                    </span>
                    <p className="text-gray-500">{story.after}</p>
                  </div>
                </div>

                {/* Impact details */}
                <div className="space-y-1.5 text-xs">
                  <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">Mahandana Support Provided:</h4>
                  <p className="leading-relaxed text-gray-600">{story.impactCreated}</p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setSponsorStory(story)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2 text-xs font-bold text-teal-700 hover:bg-teal-500 hover:text-white hover:border-teal-500 transition-all"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    Sponsor a Similar Cause
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-gray-900">Be Part of the Next Success Story</h2>
        <p className="text-xs text-gray-500 max-w-md mx-auto">
          Every ₹500 or ₹1000 contribution sponsored buys craft materials, organic seed packs, or diagnostic medical kits for families in need.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/donate/general"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-teal-600 transition-all"
          >
            Sponsor a Family
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <QuickDonateModal
        isOpen={Boolean(sponsorStory)}
        onClose={() => setSponsorStory(null)}
        defaultAmount="1000"
        defaultCause={sponsorStory ? (STORY_CAUSE_MAP[sponsorStory.category] || 'General Donation') : 'General Donation'}
        campaignName={sponsorStory ? `Sponsor ${sponsorStory.category}` : 'Mahananda General Welfare Fund'}
      />
    </div>
  );
}
