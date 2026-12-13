'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

interface LegalDoc {
  title: string;
  subtitle: string;
  previewUrl: string;
  docUrl: string;
}

const LEGAL_DOCUMENTS: LegalDoc[] = [
  {
    title: 'CSR Certificate',
    subtitle: 'Proof of CSR registration',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/csr-Registration-Mahananda.pdf.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/csr-Registration-Mahananda.pdf',
  },
  {
    title: 'Udyam Certificate',
    subtitle: 'MSME registration proof',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/Print-_-Udyam-Registration-Certificate-MAHANANDA-FOUNDATION-1.jpg.jpeg',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/Print-_-Udyam-Registration-Certificate-MAHANANDA-FOUNDATION-1.jpg.jpeg',
  },
  {
    title: 'PAN Card',
    subtitle: 'Official tax identification',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/MAHANANDA-FOUNDATION-PANCARD-29072019_unlocked.pdf.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/MAHANANDA-FOUNDATION-PANCARD-29072019_unlocked.pdf',
  },
  {
    title: 'ISO Certificate',
    subtitle: 'Quality certification',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/iso.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/iso.png',
  },
  {
    title: '80G Certificate',
    subtitle: 'Tax exemption for donors',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/80g.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/80g.png',
  },
  {
    title: 'Section 8 License',
    subtitle: 'Government NGO license',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/s8.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/s8.png',
  },
  {
    title: '12A Certificate',
    subtitle: 'Tax exemption registration',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/12-a-Mahananda-1.pdf.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/12-a-Mahananda-1.pdf.png',
  },
  {
    title: 'Niti Aayog Unique ID',
    subtitle: 'NGO Darpan registration proof',
    previewUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/mahanada-Niti-Aayog-1.pdf.png',
    docUrl: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/mahanada-Niti-Aayog-1.pdf.png',
  }
];

export default function LegalDocuments() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Back button */}
      <div className="mb-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-600">
          <ShieldCheck className="h-4 w-4" />
          Government Registered NGO
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">Legal & Regulatory Documents</h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-3xl leading-relaxed">
          Mahananda Social Welfare Foundation (operating Mahananda Foundation) is a fully compliant Section 8 Corporate NGO. 
          To maintain absolute transparency with our donors and volunteer partners, our legal certificates 
          and certificates are publicly available for anyone to review and verify our authenticity.
        </p>
      </div>

      {/* Grid of Documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {LEGAL_DOCUMENTS.map((doc, idx) => (
          <div 
            key={idx} 
            className="flex flex-col bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
          >
            {/* Document Preview Box */}
            <div className="bg-slate-50/60 p-6 flex justify-center items-center border-b border-gray-100 h-64 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={doc.previewUrl} 
                alt={`${doc.title} Preview`}
                className="max-h-full max-w-full object-contain rounded border border-gray-200 bg-white p-1 shadow-md shadow-gray-200/50"
              />
            </div>

            {/* Document Details */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 leading-snug">{doc.title}</h3>
                <p className="text-sm text-gray-400 font-medium mt-1">{doc.subtitle}</p>
              </div>
              
              <a
                href={doc.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full text-center bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-sky-500/15"
              >
                View Document
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
