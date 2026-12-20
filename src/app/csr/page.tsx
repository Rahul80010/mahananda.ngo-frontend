'use client';

import React, { useState } from 'react';
import {
  Building2, Handshake, Heart, FileDown,
  Send, Users, CheckCircle2, ShieldCheck, CreditCard
} from 'lucide-react';
import QuickDonateModal from '../../components/QuickDonateModal';

export default function CSR() {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [csrDonateOpen, setCsrDonateOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyName && contactName && email && message) {
      setSubmitted(true);
      setCompanyName('');
      setContactName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }
  };

  const models = [
    {
      title: 'Direct Program Sponsorship',
      desc: 'Adopt a specific village or segment of our 10 Core Welfare initiatives (e.g. Sponsoring solar pumps for 50 marginal farmers or setting up 5 village digital learning hubs).',
      icon: Handshake,
    },
    {
      title: 'Disaster Emergency Grants',
      desc: 'Partner with Mahananda Foundation to mobilize disaster relief kits, medical camps, and logistics during earthquakes, flash floods, or cyclones.',
      icon: ShieldCheck,
    },
    {
      title: 'Employee Payroll Giving',
      desc: 'Onboard your corporate workforce on our direct micro-giving portal, enabling employee-matching monthly donations for critical child medical care.',
      icon: Users,
    }
  ];

  return (
    <div className="w-full pb-20 bg-slate-50/50">
      {/* Hero Banner */}
      <section className="bg-teal-500/5 py-20 border-b border-teal-500/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-100 px-3.5 py-1 text-xs font-bold text-teal-600">
            <Building2 className="h-4 w-4" />
            Corporate Social Responsibility
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">CSR & Corporate Partnerships</h1>
          <p className="text-sm sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mahandana Social Welfare Foundation partners with major enterprises to implement sustainable, verified, and high-impact social projects complying with Section 135 of the Companies Act, 2013.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setCsrDonateOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-teal-700 transition-all"
            >
              <CreditCard className="h-4 w-4" />
              Make a Direct CSR / Grant Contribution
            </button>
          </div>
        </div>
      </section>

      {/* CSR Models Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Our Collaboration Models</h2>
          <p className="text-sm text-gray-500">Flexible ways to route your corporate CSR budgets for verified grassroot impacts.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm space-y-4 hover:shadow-md transition-shadow">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-500">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-gray-900">{m.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Impact reports / Contact form Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Left Column: Impact reports (5 Cols) */}
          <div className="lg:col-span-5 space-y-8 bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-gray-900">Audit & Transparency</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We provide third-party impact audit evaluations, continuous photo-updates of beneficiaries, and 80G tax clearance certificates.
              </p>
            </div>

            <hr className="border-gray-100" />

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Download Resources</h4>
              <div className="space-y-3">
                <a
                  href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-gray-150 rounded-xl p-3.5 hover:bg-teal-50/20 hover:border-teal-200 transition-all text-xs font-bold text-gray-700 group"
                >
                  <span className="truncate">Annual Impact Report FY25.pdf</span>
                  <FileDown className="h-4.5 w-4.5 text-gray-400 group-hover:text-teal-500" />
                </a>

                <a
                  href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-gray-150 rounded-xl p-3.5 hover:bg-teal-50/20 hover:border-teal-200 transition-all text-xs font-bold text-gray-700 group"
                >
                  <span className="truncate">Foundation Compliance Docket.pdf</span>
                  <FileDown className="h-4.5 w-4.5 text-gray-400 group-hover:text-teal-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form (7 Cols) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-teal-50 border border-teal-100 rounded-3xl p-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">CSR Inquiry Submitted!</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Thank you for showing interest in partnering with Mahandana Social Welfare Foundation. Our CSR partnerships team will contact you with specific proposals and audit templates within 12 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <h2 className="text-lg font-bold text-gray-900 border-b border-gray-50 pb-4">Corporate CSR Inquiry</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Company Name</label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Acme Corporation"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                    />
                  </div>

                  {/* Contact Person Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Contact Person</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Ms. Aditi Sen"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Work Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aditi.sen@company.com"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Work Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 9999999999"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Partnership Scope / Message</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your CSR focus area, budget timeline, or specific programs you wish to support..."
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-teal-500/20 focus:bg-white focus:border-teal-500 transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-teal-500 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-teal-600 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="h-4 w-4" />
                  Submit CSR Inquiry
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      <QuickDonateModal
        isOpen={csrDonateOpen}
        onClose={() => setCsrDonateOpen(false)}
        defaultAmount="10000"
        defaultCause="NGO / Social Organization"
        campaignName="Corporate CSR & Welfare Grant"
      />
    </div>
  );
}
