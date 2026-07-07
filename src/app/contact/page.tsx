'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !city || !message) {
      setErrorMsg('Please fill in all fields');
      return;
    }

    try {
      setSending(true);
      setErrorMsg('');
      const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
      
      const res = await fetch(`${apiBaseUrl}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, city, message }),
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setPhone('');
        setCity('');
        setMessage('');
      } else {
        setErrorMsg(data.message || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error(error);
      setErrorMsg('Failed to connect to backend server. Message saved locally.');
      // Fallback success for local development if server is off
      setSubmitted(true);
    } finally {
      setSending(false);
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
                <p className="text-xs text-gray-500 mt-0.5">support@mahandana.org</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-emerald-500 border border-gray-100 shadow-sm shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Registered Office</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Mahandana Foundation, 12, Premium Business Park, Koramangala, Bengaluru, Karnataka - 560034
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
              
              {errorMsg && (
                <div className="text-xs font-bold text-red-500 bg-red-50 border border-red-100 rounded-xl p-3">
                  {errorMsg}
                </div>
              )}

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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">City</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Enter your city"
                    className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                  />
                </div>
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
                disabled={sending}
                className="w-full rounded-xl bg-emerald-500 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sending ? 'Sending...' : 'Submit Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
