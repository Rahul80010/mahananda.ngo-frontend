'use client';

import React from 'react';
import { 
  FileText, ClipboardCheck, Shuffle, HandCoins, 
  UserCheck, ArrowRight, HeartHandshake, CheckCircle2 
} from 'lucide-react';
import Link from 'next/link';
import { DONATE_URL } from '../../utils/constants';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Submit Request',
      desc: 'Beneficiaries (individuals, women micro-entrepreneurs, farmers, startups) submit their assistance request online or at one of our local Mahandana Social Centres.',
      icon: FileText,
      bullets: [
        'Fill details regarding household income, family size, and occupation.',
        'Upload required identity proofs, cost quotes, or medical bills.',
        'No registration fee required.'
      ]
    },
    {
      num: '02',
      title: 'Verification Process',
      desc: 'HelpBank block validation officers verify all details on-site. We directly contact hospitals, local village bodies, or credit offices to certify documents.',
      icon: ClipboardCheck,
      bullets: [
        'Validate bank accounts and KYC credentials.',
        'Ensure the cost estimate matches market wholesale rates.',
        'Eliminate any fraudulent applications.'
      ]
    },
    {
      num: '03',
      title: 'Program Matching',
      desc: 'Once verified, the request is cataloged under one of our 10 Core Welfare Programs based on target needs (e.g., matching a widow with the Women Empowerment Program).',
      icon: Shuffle,
      bullets: [
        'Determine if the beneficiary requires grants, equipment, or skill training.',
        'Match with corporate CSR targets and general donations.',
        'Allocate a dedicated case counselor.'
      ]
    },
    {
      num: '04',
      title: 'Funding Mobilization',
      desc: 'We launch a crowd campaign on the platform or allocate funding directly from our pool of general donations and corporate CSR grants.',
      icon: HandCoins,
      bullets: [
        'Donors can track progress and contribute directly in real-time.',
        '100% of contribution reaches the vendor or hospital (direct disbursement).',
        'Tax benefit (80G) certificates generated dynamically.'
      ]
    },
    {
      num: '05',
      title: 'Rehabilitation & Mentorship',
      desc: 'We do not just disburse funds; we monitor recovery. We distribute equipment toolkits, organic farming manure, or startup workspace access alongside active counseling.',
      icon: UserCheck,
      bullets: [
        '12 months of free business marketing, crop planning, or budget mentorship.',
        'Regular home visits to audit equipment usage and progress.',
        'Share impact updates and before/after metrics with sponsors.'
      ]
    }
  ];

  return (
    <div className="w-full pb-20 bg-slate-50/50">
      {/* Header Banner */}
      <section className="bg-emerald-500/5 py-20 border-b border-emerald-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3.5 py-1 text-xs font-bold text-emerald-600">
            <HeartHandshake className="h-4 w-4" />
            Welfare Lifecycle
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">How HelpBank Works</h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our systematic, transparent 5-step framework ensures that every donation and CSR fund reaches verified distressed families, leading to permanent social rehabilitation.
          </p>
        </div>
      </section>

      {/* Steps Timeline Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
        <div className="relative border-l border-emerald-150 ml-4 sm:ml-8 space-y-16">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative pl-10 sm:pl-16 group">
                
                {/* Timeline dot step circle */}
                <div className="absolute -left-5 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white font-black text-xs border-4 border-slate-50 shadow-md group-hover:scale-105 transition-transform duration-250">
                  {step.num}
                </div>

                {/* Content Card */}
                <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">{step.title}</h3>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {step.desc}
                  </p>

                  <hr className="border-gray-50" />

                  {/* Bullet points details */}
                  <ul className="space-y-2 text-xs">
                    {step.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-400 font-medium">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-gray-500">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* Call to actions */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-2xl font-black text-gray-900">Participate in Our Mission</h2>
        <p className="text-xs text-gray-500 max-w-sm mx-auto">
          Whether you are a donor seeking transparency, a startup seeking seed capital, or a volunteer wishing to assist, there is a place for you.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-emerald-600 transition-all"
          >
            Become a Donor
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-gray-150 bg-white px-6 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all"
          >
            Apply for Support
          </Link>
        </div>
      </section>
    </div>
  );
}
