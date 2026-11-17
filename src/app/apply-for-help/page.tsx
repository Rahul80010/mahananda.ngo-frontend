'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  HeartHandshake, ShieldCheck, Clock, FileText, 
  UploadCloud, CheckCircle2, AlertCircle, ArrowLeft,
  X, Sparkles, Building, Phone, Mail, MapPin, IndianRupee
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { submitHelpRequest, uploadPublicFile, HelpRequestPayload } from '../../utils/api';

const CATEGORIES = [
  { value: 'Medical', label: 'Medical & Surgery Support' },
  { value: 'Education', label: 'Education & Tuition Fees' },
  { value: 'Emergency', label: 'Emergency & Food / Ration' },
  { value: 'Child Care', label: 'Child Care & Welfare' },
  { value: 'Animal Care', label: 'Animal Care & Rescue' },
  { value: 'Disaster Relief', label: 'Disaster Relief' },
  { value: 'Other', label: 'Other Social Welfare' },
];

const RELATIONS = [
  'Self',
  'Parent (Father / Mother)',
  'Child (Son / Daughter)',
  'Spouse (Husband / Wife)',
  'Sibling (Brother / Sister)',
  'Friend / Colleague',
  'Social Worker / Community Representative',
];

export default function ApplyForHelpPage() {
  const router = useRouter();

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [beneficiaryRelation, setBeneficiaryRelation] = useState(RELATIONS[0]);
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [amountNeeded, setAmountNeeded] = useState('');
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [consent, setConsent] = useState(false);

  // Uploaded files
  const [uploadedDocs, setUploadedDocs] = useState<{ name: string; url: string }[]>([]);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Submission states
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedData, setSubmittedData] = useState<any>(null);

  // Handle document file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isImage = false) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setUploadError('');

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.size > 10 * 1024 * 1024) {
          throw new Error(`File ${file.name} is too large. Max allowed size is 10MB.`);
        }
        const res = await uploadPublicFile(file);
        if (isImage) {
          setUploadedImages(prev => [...prev, res.url]);
        } else {
          setUploadedDocs(prev => [...prev, { name: res.originalName, url: res.url }]);
        }
      }
    } catch (err: any) {
      console.error(err);
      setUploadError(err.message || 'Failed to upload document. Please try again.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removeDoc = (index: number) => {
    setUploadedDocs(prev => prev.filter((_, i) => i !== index));
  };

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !phone.trim() || !email.trim() || !city.trim()) {
      setErrorMessage('Please fill in your contact information completely.');
      return;
    }

    const numAmount = parseFloat(amountNeeded);
    if (isNaN(numAmount) || numAmount < 100) {
      setErrorMessage('Please enter a valid required amount (minimum ₹100).');
      return;
    }

    if (!title.trim() || !story.trim()) {
      setErrorMessage('Please provide a title and detailed story describing why you need help.');
      return;
    }

    if (!consent) {
      setErrorMessage('Please accept the declaration stating the details provided are true.');
      return;
    }

    try {
      setSubmitting(true);
      const payload: HelpRequestPayload = {
        name,
        phone,
        email,
        city,
        category,
        amountNeeded: numAmount,
        title,
        story,
        beneficiaryRelation,
        documents: uploadedDocs,
        images: uploadedImages,
      };

      const result = await submitHelpRequest(payload);
      setSubmittedData(result.helpRequest || { id: 'HB-REQ-' + Math.floor(100000 + Math.random() * 900000) });
      
      // Fire celebratory confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Failed to submit application. Please check your network.');
    } finally {
      setSubmitting(false);
    }
  };

  // If successfully submitted, show confirmation screen
  if (submittedData) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 flex-grow">
        <div className="bg-white border border-emerald-100 rounded-3xl p-8 sm:p-12 shadow-xl shadow-emerald-500/5 text-center space-y-6">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-500 border border-emerald-200">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
              <Sparkles className="h-3.5 w-3.5" />
              Application Received Successfully
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
              Your Application Has Been Submitted!
            </h1>
            <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
              Thank you for reaching out to HelpBank. Your request has been forwarded to our verification officers for review.
            </p>
          </div>

          <div className="bg-slate-50 border border-gray-150 rounded-2xl p-5 max-w-md mx-auto text-left space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Application Reference ID:</span>
              <span className="font-mono font-bold text-gray-900">{submittedData._id || 'HB-REQ-' + Date.now().toString().slice(-6)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Applicant Name:</span>
              <span className="font-semibold text-gray-800">{name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Category:</span>
              <span className="font-semibold text-emerald-600">{category}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Requested Amount:</span>
              <span className="font-bold text-gray-900">₹{parseFloat(amountNeeded).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Current Status:</span>
              <span className="inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700 border border-amber-200">
                Pending Verification
              </span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <ShieldCheck className="h-5 w-5 text-emerald-500 mb-2" />
                <h4 className="text-xs font-bold text-gray-900">1. Verification</h4>
                <p className="text-[11px] text-gray-500 mt-1">Our review board verifies the uploaded bills and estimates within 24-48 hours.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <Phone className="h-5 w-5 text-emerald-500 mb-2" />
                <h4 className="text-xs font-bold text-gray-900">2. Phone Interview</h4>
                <p className="text-[11px] text-gray-500 mt-1">A verification coordinator will connect with you via phone or WhatsApp.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                <Building className="h-5 w-5 text-emerald-500 mb-2" />
                <h4 className="text-xs font-bold text-gray-900">3. Campaign Launch</h4>
                <p className="text-[11px] text-gray-500 mt-1">Once verified, a dedicated fundraising campaign is published for public donations.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-xs font-bold text-white shadow-md hover:bg-emerald-600 transition-all"
              >
                Go to Homepage
              </Link>
              <Link
                href="/campaigns"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Explore Active Campaigns
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Header Back Button */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Banner / Title Header */}
      <div className="bg-gradient-to-br from-emerald-50 via-teal-50/40 to-white border border-emerald-100 rounded-3xl p-6 sm:p-10 mb-8 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-bold text-emerald-800">
            <HeartHandshake className="h-4 w-4 text-emerald-600" />
            100% Free Beneficiary Registration
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight leading-tight">
            Apply for Financial Assistance
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed pt-1">
            If you, a family member, or someone in your community is facing critical medical expenses, urgent tuition requirements, or an emergency crisis, please submit your request below. HelpBank validates documents and launches verified fundraising campaigns.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-700">
              <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Zero Platform Fee for Patients</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-700">
              <Clock className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Review within 24-48 Hours</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-semibold text-gray-700">
              <Building className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Direct Hospital / Institution Payout</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
        {errorMessage && (
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl text-xs font-semibold">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Section 1: Contact & Personal Info */}
        <div className="space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-black">
                1
              </span>
              Applicant & Contact Information
            </h2>
            <p className="text-xs text-gray-400 mt-1">Please enter accurate contact details so our verification team can reach you.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Relation to Beneficiary <span className="text-red-500">*</span>
              </label>
              <select
                value={beneficiaryRelation}
                onChange={(e) => setBeneficiaryRelation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all cursor-pointer"
              >
                {RELATIONS.map(rel => (
                  <option key={rel} value={rel}>{rel}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Phone / WhatsApp Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter mobile number"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                City & State <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city, state"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
                required
              />
            </div>
          </div>
        </div>

        {/* Section 2: Need & Cause Details */}
        <div className="space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-black">
                2
              </span>
              Cause Details & Financial Requirement
            </h2>
            <p className="text-xs text-gray-400 mt-1">Specify the financial requirement and describe your situation.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Help Category <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
                Total Required Amount (INR) <span className="text-red-500">*</span>
              </label>
              <div className="relative flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:bg-white focus-within:border-emerald-500 transition-all">
                <span className="text-sm font-bold text-gray-400 mr-2">₹</span>
                <input
                  type="number"
                  min="100"
                  step="1"
                  value={amountNeeded}
                  onChange={(e) => setAmountNeeded(e.target.value)}
                  placeholder="Enter required amount"
                  className="w-full bg-transparent text-sm font-bold text-gray-900 outline-none"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
              Campaign Title / Headline <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief title describing the need"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs font-semibold text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">
              Full Story & Situation Details <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={5}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="Describe the medical situation, educational background, hospital or institution details, family financial condition, and why financial support is required..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs font-medium text-gray-900 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:border-emerald-500 transition-all"
              required
            />
            <p className="text-[11px] text-gray-400">Clear information accelerates document validation and campaign approval.</p>
          </div>
        </div>

        {/* Section 3: Document & Photo Proof Upload */}
        <div className="space-y-4">
          <div className="border-b border-gray-100 pb-3">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-black">
                3
              </span>
              Proof & Supporting Documents
            </h2>
            <p className="text-xs text-gray-400 mt-1">Upload hospital estimates, prescriptions, fee structures, or government ID cards (PDF or Image, max 10MB each).</p>
          </div>

          {uploadError && (
            <p className="text-xs text-red-600 font-semibold">{uploadError}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Documents Uploader */}
            <div className="border-2 border-dashed border-gray-200 hover:border-emerald-400 rounded-2xl p-6 text-center space-y-3 transition-colors bg-gray-50/50">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">Upload Reports / Fee Invoices (PDF or Image)</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Hospital bills, doctor prescriptions, institution fee slips</p>
              </div>
              <label className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-sm cursor-pointer transition-all">
                <UploadCloud className="h-4 w-4 text-emerald-500" />
                <span>{uploading ? 'Uploading...' : 'Choose Documents'}</span>
                <input
                  type="file"
                  multiple
                  accept=".pdf,image/*"
                  onChange={(e) => handleFileUpload(e, false)}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>

            {/* Photos Uploader */}
            <div className="border-2 border-dashed border-gray-200 hover:border-emerald-400 rounded-2xl p-6 text-center space-y-3 transition-colors bg-gray-50/50">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <UploadCloud className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-800">Upload Photos of Beneficiary / Situation</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Optional photos to support your campaign banner</p>
              </div>
              <label className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-gray-200 px-4 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 shadow-sm cursor-pointer transition-all">
                <UploadCloud className="h-4 w-4 text-emerald-500" />
                <span>{uploading ? 'Uploading...' : 'Choose Photos'}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, true)}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Uploaded Documents List */}
          {uploadedDocs.length > 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-gray-700">Attached Documents ({uploadedDocs.length}):</p>
              <div className="flex flex-wrap gap-2">
                {uploadedDocs.map((doc, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-3 py-1.5 text-xs font-medium">
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate max-w-[200px]">{doc.name}</span>
                    <button
                      type="button"
                      onClick={() => removeDoc(idx)}
                      className="text-emerald-700 hover:text-red-600 transition-colors ml-1"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Uploaded Images List */}
          {uploadedImages.length > 0 && (
            <div className="space-y-2 pt-2">
              <p className="text-xs font-bold text-gray-700">Attached Photos ({uploadedImages.length}):</p>
              <div className="flex flex-wrap gap-3">
                {uploadedImages.map((imgUrl, idx) => (
                  <div key={idx} className="relative h-16 w-20 rounded-xl overflow-hidden border border-gray-200 group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imgUrl} alt="Uploaded proof" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 bg-black/60 hover:bg-red-600 text-white rounded-full p-1 transition-all"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 4: Declaration & Consent */}
        <div className="bg-slate-50 border border-gray-200 rounded-2xl p-4 sm:p-5 space-y-3">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="h-4 w-4 mt-0.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
              required
            />
            <span className="text-xs text-gray-600 leading-relaxed select-none">
              <strong className="text-gray-900">Declaration & Consent:</strong> I declare that all information, contact details, and uploaded medical or financial documents provided above are genuine, accurate, and truthful. I authorize HelpBank Foundation to verify these records with doctors, hospitals, or academic institutions for crowdfunding approval.
            </span>
          </label>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting || uploading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 py-4 text-center text-sm font-bold text-white shadow-lg shadow-emerald-500/25 hover:bg-emerald-600 hover:shadow-xl hover:shadow-emerald-500/35 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5"
          >
            {submitting ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div>
                Submitting Application...
              </>
            ) : (
              <>
                <HeartHandshake className="h-5 w-5" />
                Submit Application for Help
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
