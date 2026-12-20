'use client';

import React, { useState } from 'react';
import { 
  ArrowLeft, HeartHandshake, ShieldCheck, CheckCircle2, 
  ChevronRight, Sparkles, X, Milestone, BookOpen, Baby, 
  Activity, GraduationCap, Briefcase, HelpingHand, Sprout, Heart, CreditCard 
} from 'lucide-react';
import Link from 'next/link';
import QuickDonateModal from '../../components/QuickDonateModal';

const PROGRAM_CAUSE_MAP: Record<string, string> = {
  'financial-restart': 'Personal / Family Help',
  'women-empowerment': 'Women & Family Support',
  'startup-support': 'Business / Startup Support',
  'covid-recovery': 'Business / Startup Support',
  'business-revival': 'Business / Startup Support',
  'farmer-support': 'Farmer Support',
  'senior-care': 'Medical / Healthcare Support',
  'family-rehabilitation': 'Personal / Family Help',
  'youth-startup': 'Business / Startup Support',
  'education-development': 'Education / Student Support',
};

interface Program {
  id: string;
  title: string;
  icon: any;
  tagline: string;
  overview: string;
  objectives: string[];
  eligibility: string[];
  benefits: string[];
  process: string[];
}

const PROGRAMS: Program[] = [
  {
    id: 'financial-restart',
    title: 'Financial Life Restart Program',
    icon: HelpingHand,
    tagline: 'Supporting distressed families facing sudden financial setbacks.',
    overview: 'This program provides direct grant aid, legal advice, and budget mentorship to households facing immediate debt, mortgage stress, or bankruptcy due to unforeseen crises.',
    objectives: [
      'Disburse immediate micro-grants for essential utilities and rent.',
      'Provide free credit counseling and debt restructuring support.',
      'Help families establish sustainable budgets and income streams.'
    ],
    eligibility: [
      'Families with household income below ₹3 Lakhs per annum.',
      'Proof of sudden loss of income, job loss, or medical emergency.',
      'Active debt notices or mortgage distress documents.'
    ],
    benefits: [
      'Direct grant of up to ₹25,000 for emergency utility/rent support.',
      '12 months of free credit counseling and debt mentorship.',
      'Access to low-interest livelihood restart microloans.'
    ],
    process: [
      'Submit the program support request form along with income certificates.',
      'Undergo document validation and verification by local welfare coordinators.',
      'On approval, grant disbursement is processed directly to utility providers or land owners.'
    ]
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment Program',
    icon: Sparkles,
    tagline: 'Sponsoring women micro-entrepreneurs and self-help groups.',
    overview: 'Empowering homemakers, widows, and single mothers by sponsoring sewing machines, raw materials, digital training, and interest-free startup grants.',
    objectives: [
      'Provide toolkits (e.g. sewing machines, processing units) to rural women.',
      'Set up local digital literacy and tailoring academies.',
      'Connect women-led micro-enterprises with city buyers.'
    ],
    eligibility: [
      'Widows, single mothers, or distressed women aged 18-50.',
      'Minimum educational qualification not required; dedication is key.',
      'Desire to start a home-based business or join a local cooperative.'
    ],
    benefits: [
      'Free tailoring or craft toolkit (worth up to ₹15,000).',
      '3 months of comprehensive skills and digital marketing training.',
      'Interest-free startup capital seed grants of up to ₹50,000.'
    ],
    process: [
      'Submit application at nearest Mahandana Social Centre or online portal.',
      'Attend the basic skill-screening interview and program briefing.',
      'Receive toolkits during the monthly distribution drive on approval.'
    ]
  },
  {
    id: 'startup-support',
    title: 'Startup Support Program',
    icon: Briefcase,
    tagline: 'Empowering first-generation entrepreneurs and social startups.',
    overview: 'Supporting young entrepreneurs from rural areas with technical mentoring, incubator workspaces, and initial seed funding to turn ideas into realities.',
    objectives: [
      'Nurture sustainable grassroot innovations and business ideas.',
      'Provide active mentorship from senior startup founders.',
      'Disburse equity-free seed grants for product prototyping.'
    ],
    eligibility: [
      'First-generation founders aged 18-35 from Tier-2/3 cities or villages.',
      'Innovative business model focusing on environment, agriculture, or livelihood.',
      'Registered partnership, LLP, or Private Limited structure.'
    ],
    benefits: [
      'Equity-free prototype seed grant of up to ₹1,00,000.',
      '6 months of incubator workspace access (Bengaluru/Mumbai hubs).',
      'Free legal incorporation and tax registration compliance assistance.'
    ],
    process: [
      'Pitch deck and business plan submission via the Startup Portal.',
      'Present prototype before the Mahandana Incubator Review Panel.',
      'Successful cohorts receive milestone-linked seed fund disbursements.'
    ]
  },
  {
    id: 'covid-recovery',
    title: 'COVID Recovery Business Support',
    icon: Milestone,
    tagline: 'Helping small shops and vendors survive long-term pandemic impacts.',
    overview: 'Providing emergency inventory restock grants and rent subsidies to tea shops, grocery stores, and local artisans who lost businesses during lock-downs.',
    objectives: [
      'Re-establish small roadside vendors and family grocery stores.',
      'Offer interest-free rehabilitation grants to cover accumulated shop rent.',
      'Prevent local merchant families from falling into permanent debt trap.'
    ],
    eligibility: [
      'Proprietors of street kiosks, tea stalls, or local mom-and-pop shops.',
      'Proof of business active prior to COVID-19 and distress details.',
      'No formal banking loans available due to low credit score.'
    ],
    benefits: [
      'One-time raw inventory restock grant of up to ₹30,000.',
      'Shop rent subsidy support of up to ₹5,000/month for 3 months.',
      'Basic accounting application set up and smartphone training.'
    ],
    process: [
      'Submit a simple shop-ownership proof photo and local recommendation letter.',
      'On-site verification check by Mahananda Foundation local volunteer teams.',
      'Disbursement of inventory kit directly from wholesale merchants.'
    ]
  },
  {
    id: 'business-revival',
    title: 'Small Business Revival Mission',
    icon: HeartHandshake,
    tagline: 'Supporting handloom weavers, potters, and traditional artisans.',
    overview: 'Reviving traditional Indian arts, handlooms, and pottery by supplying high-grade clay, threads, advanced equipment, and direct market access.',
    objectives: [
      'Preserve traditional handlooms, handicrafts, and village arts.',
      'Modernize equipment (such as power-looms and electric clay wheels).',
      'Expose local artisans directly to national e-commerce portals.'
    ],
    eligibility: [
      'Traditional heritage artisans, potters, weavers, or wood carvers.',
      'Income from craft accounts for more than 70% of total family earnings.',
      'Registered with local craft development commissions.'
    ],
    benefits: [
      'Advanced electric wheel, looms, or carving tool kits.',
      'Subsidized raw material warehouse supply vouchers.',
      'Free cataloging and onboarding on major national e-commerce sites.'
    ],
    process: [
      'Submit proof of craft registration and identity details.',
      'Equipment needs assessment by Mahandana craft specialists.',
      'Toolkit distribution and onboarding workshop.'
    ]
  },
  {
    id: 'farmer-support',
    title: 'Farmer Support Program',
    icon: Sprout,
    tagline: 'Sponsoring solar water pumps, organic manure, and seeds.',
    overview: 'Helping marginal farmers reduce input costs by setting up organic manure production, sponsoring seeds, and deploying low-cost solar borewells.',
    objectives: [
      'Promote zero-budget natural farming among smallholders.',
      'Reduce irrigation cost by sponsoring solar-powered water pumps.',
      'Avoid high-interest seeds/manure loans from local money lenders.'
    ],
    eligibility: [
      'Marginal farmers owning less than 2 acres of cultivable dry-land.',
      'Income primarily dependent on single seasonal rain-fed crop.',
      'Active farmer certificate (KCC/Land holding records).'
    ],
    benefits: [
      'Free organic bio-fertilizer and native seed kits.',
      '75% subsidy support on solar pump sets and micro-drip systems.',
      'Free monthly workshops on crop diversification and soil health.'
    ],
    process: [
      'Apply with photocopy of Land Holding records and farmer cards.',
      'Soil test and irrigation needs verification by block inspectors.',
      'Equipment delivery and installation with solar technician support.'
    ]
  },
  {
    id: 'senior-care',
    title: 'Senior Citizen Care Initiative',
    icon: Activity,
    tagline: 'Ensuring medical checkups and basic monthly pensions.',
    overview: 'Providing free diagnostic medicines, reading glasses, walking aids, and raw grocery kits to abandoned and destitute elderly citizens.',
    objectives: [
      'Address critical healthcare and diagnostic support for elders.',
      'Deliver monthly nutrition kits containing grains and medicines.',
      'Set up local community medical camps and cataract surgeries.'
    ],
    eligibility: [
      'Elders aged 60+ with no direct family support or source of income.',
      'Residents of verified slums, low-income blocks, or rural wards.',
      'Not receiving any active private or major corporate monthly pension.'
    ],
    benefits: [
      'Monthly medicine and grocery dry ration kits (worth ₹2,500).',
      'Free prescription reading glasses and walking aids.',
      'Free access to local health checkup clinics and diagnostics.'
    ],
    process: [
      'Nomination by local residents, volunteers, or ward councilors.',
      'Home verification visit by Mahananda Foundation welfare officer.',
      'Onboarding on monthly ration distribution cycles.'
    ]
  },
  {
    id: 'family-rehabilitation',
    title: 'Poor Family Rehabilitation',
    icon: Heart,
    tagline: 'Assisting shelter-less families with raw roofing sheets and beds.',
    overview: 'Providing roof repairs (waterproof sheets, tin roofs), bedding sets, and clean sanitation toilets to families in slums and raw mud-houses.',
    objectives: [
      'Secure poor families from heavy rain, heat waves, and storms.',
      'Set up community sanitation blocks and personal toilet units.',
      'Distribute sleeping floor mats, warm blankets, and mosquito nets.'
    ],
    eligibility: [
      'Families living in kutcha houses, temporary tarpaulin tents, or slums.',
      'Household income below ₹1.5 Lakhs per year.',
      'No property or concrete house owned in India.'
    ],
    benefits: [
      'Monsoon roofing package (roofing sheets, bamboo frames, waterproofing).',
      'Personal household toilet setup (in collaboration with local bodies).',
      'Welfare kit: 4 blankets, 2 sleeping mats, and basic solar lantern.'
    ],
    process: [
      'Submit simple photo of the dwelling place along with address details.',
      'Welfare volunteer visit to assess exact structural requirements.',
      'Roofing materials delivered and built with local workforce support.'
    ]
  },
  {
    id: 'youth-startup',
    title: 'Youth Skill & Startup Funding',
    icon: GraduationCap,
    tagline: 'Vocational training and seed capital for technical graduates.',
    overview: 'Funding vocational skill training (electrician, mobile repair, solar technician) for local youth, followed by a starter-toolkit grant.',
    objectives: [
      'Promote local employment and skill-based entrepreneurship.',
      'Provide professional toolkits to fresh vocational trainees.',
      'Guide youth to launch small local service agencies.'
    ],
    eligibility: [
      'Unemployed youths aged 18-28 from low-income groups.',
      'Completed Class 10/12 or ITI diploma course.',
      'Commitment to attend the full 30-day skill upgrade workshop.'
    ],
    benefits: [
      'Free enrollment in certified skill training courses.',
      'Starter Toolkit (e.g. electrical testing gear, toolsets worth ₹8,000).',
      'Livelihood restart grants of up to ₹20,000 to launch shop.'
    ],
    process: [
      'Registration with ITI certificate or basic educational marksheets.',
      'Aptitude matching and program counseling session.',
      'Course completion certification followed by toolkit distribution.'
    ]
  },
  {
    id: 'education-development',
    title: 'Education & Skill Development',
    icon: BookOpen,
    tagline: 'Sponsoring tuition, school bags, and computer libraries.',
    overview: 'Sponsoring school fees of orphan children, distributing school bags, and setting up community digital learning centers with desktop systems.',
    objectives: [
      'Ensure zero primary school dropouts in sponsored villages.',
      'Provide basic school supplies (shoes, bags, umbrellas, uniforms).',
      'Build village digital libraries with high-speed internet links.'
    ],
    eligibility: [
      'Orphans, children of single parents, or manual labor households.',
      'Enrolled in government or low-cost community schools.',
      'Consistent attendance record of above 75% in school.'
    ],
    benefits: [
      '100% tuition sponsorship directly disbursed to school.',
      'Annual stationery package (school bag, books, writing set).',
      'Free access to local Mahananda Foundation digital learning computer lab.'
    ],
    process: [
      'School recommendation letter and fee structure submission.',
      'Welfare board verification of family financial status.',
      'Direct fee disbursement to the school board registry.'
    ]
  }
];

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [donateTarget, setDonateTarget] = useState<{ title: string; cause: string } | null>(null);

  return (
    <div className="w-full pb-20 bg-slate-50/50">
      {/* Header Banner */}
      <section className="bg-teal-500/5 py-20 border-b border-teal-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1 text-xs font-bold text-teal-600">
            <HeartHandshake className="h-4 w-4" />
            Active Social Initiatives
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Our Core Welfare Programs</h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mahandana Social Welfare Foundation is dedicated to empowering local communities, assisting farmers, backing startups, and rehabilitating distressed families with dignity.
          </p>
        </div>
      </section>

      {/* Grid of Programs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((prog) => {
            const Icon = prog.icon;
            return (
              <div 
                key={prog.id}
                className="group bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-gray-200/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-500 group-hover:scale-105 transition-transform duration-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-gray-900 leading-snug group-hover:text-teal-500 transition-colors">
                      {prog.title}
                    </h3>
                    <p className="text-xs text-teal-600 font-bold tracking-tight">
                      {prog.tagline}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {prog.overview}
                  </p>
                </div>

                <div className="pt-6 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-gray-100 bg-gray-50 py-2.5 text-center text-xs font-bold text-gray-700 hover:bg-gray-100 transition-all"
                  >
                    Blueprint
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setDonateTarget({
                      title: prog.title,
                      cause: PROGRAM_CAUSE_MAP[prog.id] || 'General Donation',
                    })}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-500 py-2.5 text-center text-xs font-bold text-white shadow-sm hover:bg-teal-600 transition-all"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    Sponsor
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            {/* Close button */}
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-50"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header info */}
            <div className="flex items-start gap-4 pr-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-500 shrink-0">
                <selectedProgram.icon className="h-6 w-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-500 tracking-wider">Mahandana Foundation Blueprint</span>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">{selectedProgram.title}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{selectedProgram.tagline}</p>
              </div>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-6 text-xs sm:text-sm text-gray-600">
              {/* Overview */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">1. Program Overview</h4>
                <p className="leading-relaxed">{selectedProgram.overview}</p>
              </div>

              {/* Objectives */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">2. Key Objectives</h4>
                <ul className="space-y-1.5">
                  {selectedProgram.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">3. Eligibility Criteria</h4>
                <ul className="space-y-1.5">
                  {selectedProgram.eligibility.map((el, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0 mt-2" />
                      <span>{el}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Benefits */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">4. Program Benefits</h4>
                <ul className="space-y-1.5">
                  {selectedProgram.benefits.map((ben, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                      <span>{ben}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Application Process */}
              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900 uppercase tracking-wider text-[10px]">5. How to Apply</h4>
                <ol className="space-y-2 list-decimal list-inside pl-1">
                  {selectedProgram.process.map((step, idx) => (
                    <span key={idx} className="block text-gray-600 pl-4 relative">
                      <span className="absolute left-0 top-0 font-bold text-teal-500">{idx+1}.</span>
                      {step}
                    </span>
                  ))}
                </ol>
              </div>
            </div>

            <hr className="border-gray-100" />

            <div className="flex gap-4 pt-2">
              <Link
                href="/contact"
                onClick={() => setSelectedProgram(null)}
                className="flex-grow inline-flex items-center justify-center rounded-xl border border-gray-100 bg-gray-50 py-3 text-center text-xs font-bold text-gray-700 hover:bg-gray-100 transition-all"
              >
                Inquire Program Details
              </Link>
              <button
                type="button"
                onClick={() => {
                  const prog = selectedProgram;
                  setSelectedProgram(null);
                  setDonateTarget({
                    title: prog.title,
                    cause: PROGRAM_CAUSE_MAP[prog.id] || 'General Donation',
                  });
                }}
                className="flex-grow inline-flex items-center justify-center gap-1.5 rounded-xl bg-teal-500 py-3 text-center text-xs font-bold text-white shadow-md hover:bg-teal-600 transition-all"
              >
                <CreditCard className="h-4 w-4" />
                Sponsor this Program
              </button>
            </div>
          </div>
        </div>
      )}

      <QuickDonateModal
        isOpen={Boolean(donateTarget)}
        onClose={() => setDonateTarget(null)}
        defaultAmount="1000"
        defaultCause={donateTarget?.cause || 'General Donation'}
        campaignName={donateTarget?.title || 'Mahananda General Welfare Fund'}
      />
    </div>
  );
}
