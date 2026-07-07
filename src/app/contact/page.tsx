'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 flex-grow">
      {/* Page Header */}
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight">Contact Our Team</h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto leading-relaxed">
          Have queries regarding campaign verification, corporate partnerships, or donation receipts? Get in touch with our helpdesk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Contact Info Col */}
        <div className="lg:col-span-5 space-y-8 bg-gray-50 border border-gray-100 rounded-3xl p-8 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900">Reach Us Directly</h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            Our NGO verification board and support agents are active Monday to Saturday from 9:00 AM to 6:00 PM (IST).
          </p>

          <ul className="space-y-6 text-sm">
            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-500 border border-gray-100 shadow-sm shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Phone Support</h4>
                <p className="text-xs text-gray-500 mt-0.5">+91 96371 22391</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-500 border border-gray-100 shadow-sm shrink-0">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Email Address</h4>
                <p className="text-xs text-gray-500 mt-0.5">support@helpbank.in</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-500 border border-gray-100 shadow-sm shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Registered Office</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Premium Business Hub, Pune, Maharashtra - 411001
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Contact Form Col */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-8 text-center space-y-4 animate-in zoom-in-95 duration-200">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Message Sent Successfully!</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Thank you for contacting HelpBank. Our team has received your query and will respond via email within 24 business hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-gray-900 border-b border-gray-50 pb-4">Send a Message</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Subject (Optional)</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this regarding?"
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Message Description</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please describe your query here..."
                  className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full rounded-xl bg-emerald-500 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
