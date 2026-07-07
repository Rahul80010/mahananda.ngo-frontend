import React from 'react';
import Link from 'next/link';
import { Target, Eye, ShieldCheck, HeartHandshake, ArrowRight } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Verified Campaigns', value: '1,200+' },
    { label: 'Total Funds Raised', value: '₹12 Cr+' },
    { label: 'Happy Donors', value: '45,000+' },
    { label: 'Direct Beneficiaries', value: '8,500+' },
  ];

  return (
    <div className="w-full pb-20">
      {/* Intro Banner */}
      <section className="bg-emerald-500/5 py-16 sm:py-24 border-b border-emerald-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Our Mission & Impact</h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            HelpBank was founded with a single goal: to make emergency crowdfunding transparent, immediate, and secure. We connect individuals in need with kind supporters across the globe.
          </p>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-1">
              <p className="text-2xl sm:text-4xl font-black text-emerald-500">{stat.value}</p>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Vision Cards */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Card 1: Mission */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Our Mission</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              To provide an intuitive, verified, and transparent crowdfunding ecosystem that helps people secure urgent funds for medical treatments, disaster relief, animal care, and education, ensuring every rupee goes directly to the intended cause.
            </p>
          </div>

          {/* Card 2: Vision */}
          <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">Our Vision</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              To create a world where financial limitations never stand in the way of life-saving medical care, basic children&apos;s education, or emergency animal treatment, built on absolute community trust.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-100 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Our Core Operating Values</h2>
            <p className="text-sm text-gray-500">How we maintain the integrity and transparency of our donation gateway.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Value 1 */}
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-500 shadow-md">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-gray-900">100% Verification</h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                No campaign is published without a rigorous check of hospital certificates, ID cards, and medical boards to prevent fraud.
              </p>
            </div>

            {/* Value 2 */}
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-500 shadow-md">
                <HeartHandshake className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Community Support</h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                We work alongside hospital coordinators, schools, and rescue shelters directly to understand exact needs on the ground.
              </p>
            </div>

            {/* Value 3 */}
            <div className="text-center space-y-4">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald-500 shadow-md">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-gray-900">Zero Administrative Cuts</h3>
              <p className="text-xs text-gray-500 leading-relaxed max-w-xs mx-auto">
                Apart from minor third-party processing fees from payment gateways, 100% of the funds go straight to the campaign beneficiary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Be the Change Today</h2>
        <p className="text-sm text-gray-500 max-w-lg mx-auto">
          Your contribution of ₹500 or ₹1000 can sponsor a child&apos;s terminal exam fees or buy medicine for a stray rescue puppy.
        </p>
        <Link
          href="/campaigns"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-600 transition-all hover:-translate-y-0.5"
        >
          View Campaigns
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
