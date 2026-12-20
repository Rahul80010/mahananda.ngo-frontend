'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Target, 
  Eye, 
  HeartHandshake, 
  Sparkles, 
  CheckCircle2, 
  Mail, 
  Phone, 
  MapPin, 
  Building2,
  CreditCard
} from 'lucide-react';
import QuickDonateModal from '../../components/QuickDonateModal';

export default function AboutPage() {
  const [donateAmount, setDonateAmount] = useState<string | null>(null);
  const supportCategories = [
    { emoji: '🍚', title: 'Food & Basic Needs', desc: 'Immediate ration kits, hunger relief drives, and nutrition support for destitute families.' },
    { emoji: '🏥', title: 'Health & Medical Support', desc: 'Emergency surgeries, critical illness treatments, medicines, and hospital care funds.' },
    { emoji: '📚', title: 'Education', desc: 'Tuition fees, school uniforms, books, stationery, and higher education scholarships.' },
    { emoji: '👩', title: 'Women Empowerment', desc: 'Skill development, vocational training, self-help groups, and micro-enterprise setups.' },
    { emoji: '🌾', title: 'Farmers & Rural Development', desc: 'Solar pumps, seeds, agricultural toolkits, irrigation assistance, and soil welfare.' },
    { emoji: '🚀', title: 'Startups & Entrepreneurs', desc: 'Seed funding assistance, micro-grants, mentorship, and toolkit support for innovators.' },
    { emoji: '🏪', title: 'Business & Shop Restructuring', desc: 'Revival aid for small vendors, kirana stores, and artisans overcoming financial crises.' },
    { emoji: '💍', title: 'Matrimonial & Family Support', desc: 'Community wedding assistance and dignified matrimonial support for low-income families.' },
    { emoji: '👨‍👩‍👧', title: 'Family Restructuring', desc: 'Comprehensive rehabilitation, livelihood stabilization, and emergency household relief.' },
    { emoji: '👴', title: 'Senior Citizen Support', desc: 'Geriatric healthcare, elderly care home essentials, daily living aids, and companionship.' },
    { emoji: '🏫', title: 'School & College Activities', desc: 'Digital classrooms, science laboratories, sports kits, and campus infrastructure.' },
    { emoji: '🛕', title: 'Religious & Community Activities', desc: 'Community hall restorations, cultural gatherings, pilgrimage aid, and festival harmony.' },
    { emoji: '🤝', title: 'Social Welfare Programmes', desc: 'Grassroot outreach campaigns, legal assistance, disability aid, and civic welfare.' },
    { emoji: '🐾', title: 'Animal Care', desc: 'Rescue missions, veterinary treatment, vaccination drives, and shelter for street animals.' },
    { emoji: '🌱', title: 'Environment & Social Activities', desc: 'Tree plantation drives, clean water initiatives, waste management, and renewable energy.' },
    { emoji: '🧒', title: 'Child Welfare & Child Protection', desc: 'Orphan care, child safety safeguards, malnutrition prevention, and shelter homes.' },
    { emoji: '🦠', title: 'COVID-19 Business & Livelihood Restructuring', desc: 'Post-pandemic economic revival, business recapitalization, and livelihood recovery.' },
    { emoji: '🗳️', title: 'Election & Public Campaign Activities', desc: 'Voter awareness camps, democratic education, youth civic leadership, and public reforms.' },
    { emoji: '👩‍🦰', title: 'Women Social Activities', desc: 'Menstrual hygiene drives, health screenings, mental wellness camps, and self-defense.' },
    { emoji: '🎪', title: 'Social & Community Events', desc: 'Cultural fairs, community sports tournaments, youth assemblies, and harmony festivals.' },
  ];

  const beneficiaryList = [
    'Underprivileged individuals and families facing sudden medical emergencies or critical healthcare crises.',
    'Meritorious students from economically weaker sections seeking school, college, or competitive exam support.',
    'Women homemakers and aspiring micro-entrepreneurs striving for financial independence and self-reliance.',
    'Small and marginal farmers requiring sustainable agricultural resources, seeds, or irrigation infrastructure.',
    'Local shop owners, street vendors, and traditional artisans whose livelihoods have been disrupted.',
    'Senior citizens, destitute elders, and abandoned individuals requiring compassionate care and medical access.',
    'Animal caretakers, rescuers, and volunteers working tirelessly for stray and injured animal welfare.',
    'Grassroots community organizers and social volunteers spearheading localized welfare and civic development drives.'
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 space-y-8 bg-white border border-gray-100 rounded-3xl my-10 shadow-sm leading-relaxed text-sm text-gray-600">
      
      {/* 1. Hero Banner */}
      <div className="text-center space-y-3 border-b border-gray-100 pb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-teal-50 text-teal-600 border border-teal-100">
          <ShieldCheck className="h-3.5 w-3.5" />
          Empowering Grassroot Change
        </span>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight sm:text-3xl">
          Welcome to Mahananda Foundation
        </h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto italic">
          &ldquo;Connecting compassionate hearts with individuals and communities striving to overcome adversity.&rdquo;
        </p>
      </div>

      {/* 2. Intro Paragraph */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">About Mahananda Foundation</h3>
        <p>
          <strong className="text-gray-800">Mahananda Foundation</strong> is a transformative digital crowdfunding and community enablement initiative operating as a dedicated programme of the <strong className="text-gray-800">Mahananda Social Welfare Foundation</strong>. We bridge the gap between people facing critical life hardships and generous donors who want to create tangible, verifiable social impact.
        </p>
        <p>
          Whether responding to an unexpected medical crisis, empowering a marginal farmer, supporting a girl child&apos;s higher education, or reviving a neighborhood family store, Mahananda Foundation provides an open, trusted, and empathetic platform where every request is honored with dignity.
        </p>
      </div>

      {/* 3. Our Mission */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
            <Target className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-gray-900 text-base">Our Mission</h3>
        </div>
        <p>
          Our mission is to build an inclusive, reliable, and transparent digital ecosystem that democratizes access to emergency aid and developmental capital. We aim to ensure that no individual or family suffers in silence due to financial distress, and that grassroots social causes receive the verified resources they need to thrive.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="flex items-start gap-2 bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs">
            <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
            <span><strong>100% Verified Needs:</strong> Multi-tiered documentation and field verification before campaign publishing.</span>
          </div>
          <div className="flex items-start gap-2 bg-gray-50 border border-gray-100 rounded-xl p-3 text-xs">
            <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
            <span><strong>Zero Commission Deductions:</strong> Maximum funds channeled directly to the verified beneficiary cause.</span>
          </div>
        </div>
      </div>

      {/* 4. What Does Mahananda Foundation Support? */}
      <div className="space-y-5">
        <div className="space-y-1">
          <h3 className="font-bold text-gray-900 text-base">What Does Mahananda Foundation Support?</h3>
          <p className="text-xs text-gray-500">
            We provide structured fundraising assistance across a comprehensive spectrum of 20 humanitarian and community development categories:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {supportCategories.map((item, index) => (
            <div 
              key={index} 
              className="bg-gray-50/70 border border-gray-100 rounded-2xl p-3.5 space-y-1 hover:border-teal-200 hover:bg-teal-50/20 transition-all"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg leading-none">{item.emoji}</span>
                <h4 className="font-bold text-xs text-gray-900">{item.title}</h4>
              </div>
              <p className="text-[11px] text-gray-500 leading-snug pl-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Our Purpose */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
            <Sparkles className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-gray-900 text-base">Our Purpose</h3>
        </div>
        
        <p className="font-semibold text-gray-800">
          Mahananda Foundation is not only about raising money. It is about raising hope.
        </p>
        
        <p>
          We believe that genuine social change does not always require massive fortunes; it flourishes when ordinary citizens come together in solidarity. Even modest contributions, when combined, create monumental ripples of change:
        </p>

        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          <li><strong>₹500</strong> can sponsor an entire set of academic textbooks or provide a week&apos;s nutrition for an elderly citizen.</li>
          <li><strong>₹1,500</strong> can fund critical diagnostic health tests and life-saving prescription medicines.</li>
          <li><strong>₹5,000</strong> can equip a struggling local artisan or vendor with the essential tools needed to restart their trade.</li>
          <li><strong>₹15,000+</strong> can cover urgent hospital emergency admission deposits or micro-irrigation gear for small farmers.</li>
        </ul>

        <div className="flex flex-wrap gap-2 pt-2">
          {['500', '1500', '5000', '15000'].map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setDonateAmount(tier)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 border border-teal-200 px-3.5 py-2 text-xs font-bold text-teal-700 hover:bg-teal-500 hover:text-white hover:border-teal-500 transition-all"
            >
              <CreditCard className="h-3.5 w-3.5" />
              Donate ₹{Number(tier).toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      </div>

      {/* 6. Our Philosophy */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900 text-base">Our Philosophy</h3>
        <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-5 text-center text-sm font-bold text-teal-700">
          &ldquo;We cannot change anybody&apos;s luck, but we can try to change their bad time.&rdquo;
        </div>
        <p className="text-xs text-gray-500">
          Hardship does not define an individual&apos;s destiny. Difficult phases are temporary hurdles, and with timely financial and moral backing, any determined individual or family can rebuild their life with self-respect and courage.
        </p>
      </div>

      {/* 7. Who Can Benefit? */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
            <HeartHandshake className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-gray-900 text-base">Who Can Benefit?</h3>
        </div>
        <p>
          Any genuine applicant requiring legitimate humanitarian, developmental, educational, or medical support can seek assistance through Mahananda Foundation. Beneficiaries include:
        </p>
        <ul className="list-disc list-inside space-y-1.5 pl-4 text-xs">
          {beneficiaryList.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      {/* 8. Our Vision */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-teal-600 border border-teal-100">
            <Eye className="h-4 w-4" />
          </div>
          <h3 className="font-bold text-gray-900 text-base">Our Vision</h3>
        </div>
        <p>
          Our vision is to build a society where asking for help is not a reason for shame, and helping someone is a reason for pride. We envision a community centered on mutual aid, where asking for assistance during an emergency is met with prompt empathy rather than judgment or red tape.
        </p>
      </div>

      {/* 9. Our Commitment */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-base">Our Commitment to Transparency</h3>
        <p>
          Trust is the bedrock of everything we do. Mahananda Foundation ensures that every campaign undergoes meticulous identity and situational verification. We provide clear, verifiable updates on fund deployment so donors can witness the real-world impact of their generosity first-hand.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-center">
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
            <p className="text-base font-black text-teal-600">100%</p>
            <p className="text-[10px] font-bold uppercase text-gray-400">Direct Allocation</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
            <p className="text-base font-black text-teal-600">Zero</p>
            <p className="text-[10px] font-bold uppercase text-gray-400">Platform Cuts</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-3">
            <p className="text-base font-black text-teal-600">Verified</p>
            <p className="text-[10px] font-bold uppercase text-gray-400">Beneficiary Due Diligence</p>
          </div>
        </div>
      </div>

      {/* 10. The Mahananda Foundation Promise */}
      <div className="space-y-3">
        <h3 className="font-bold text-gray-900 text-base">The Mahananda Foundation Promise</h3>
        <div className="bg-teal-50/50 border border-teal-100 rounded-2xl p-5 text-center text-sm font-bold text-teal-700">
          &ldquo;One Help. One Hope. One Smile. One Better Tomorrow.&rdquo;
        </div>
        <p className="text-xs text-gray-500 text-center">
          Every contribution, large or small, carries the potential to save a life, restore a family&apos;s livelihood, and brighten our shared collective future.
        </p>
      </div>

      <hr className="border-gray-100" />

      {/* Contact Information */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 text-xs space-y-2">
        <div className="flex items-center gap-1.5 font-bold text-gray-900 pb-1 border-b border-gray-200/60">
          <Building2 className="h-4 w-4 text-teal-600" />
          <span>Contact & Foundation Information</span>
        </div>
        <div className="space-y-1 text-gray-600 pt-1">
          <p className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5 text-teal-600 shrink-0" />
            <span>Email: <strong>support@mahanandafoundation.org</strong></span>
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 text-teal-600 shrink-0" />
            <span>Helpline: <strong>+91 8625893909</strong></span>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
            <span>Registered Office: Premium Business Hub, Pune, Maharashtra - 411001</span>
          </p>
        </div>
      </div>

      {/* 11. Footer Tagline */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-100">
        <span className="text-xs font-semibold text-gray-400">
          Mahananda Foundation — A Programme of Mahananda Social Welfare Foundation
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDonateAmount('1000')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-teal-700 transition-all"
          >
            <CreditCard className="h-3.5 w-3.5" />
            Donate Now
          </button>
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all"
          >
            View Campaigns
          </Link>
        </div>
      </div>

      <QuickDonateModal
        isOpen={Boolean(donateAmount)}
        onClose={() => setDonateAmount(null)}
        defaultAmount={donateAmount || '1000'}
        defaultCause="General Donation"
      />
    </div>
  );
}
