'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, ExternalLink, ShieldCheck, Download } from 'lucide-react';

interface LegalDoc {
  title: string;
  authority: string;
  description: string;
  url: string;
  isPdf: boolean;
}

const LEGAL_DOCUMENTS: LegalDoc[] = [
  {
    title: 'CSR Registration Certificate (Form CSR-1)',
    authority: 'Ministry of Corporate Affairs (MCA), Govt. of India',
    description: 'Official registration certificate certifying Mahananda Foundation for undertaking Corporate Social Responsibility (CSR) projects and activities.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/csr-Registration-Mahananda.pdf',
    isPdf: true,
  },
  {
    title: '12A Registration Certificate',
    authority: 'Income Tax Department, Govt. of India',
    description: 'Registration under Section 12A of the Income Tax Act, 1961, granting tax-exempt status to our charitable activities.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/12-a-Mahananda-1.pdf',
    isPdf: true,
  },
  {
    title: '80G Tax Exemption Certificate',
    authority: 'Income Tax Department, Govt. of India',
    description: 'Certificate under Section 80G of the Income Tax Act, 1961, enabling our donors to claim 50% tax deductions on their contributions.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/80g.png',
    isPdf: false,
  },
  {
    title: 'Section 8 Incorporation License / Certificate',
    authority: 'Ministry of Corporate Affairs (MCA), Govt. of India',
    description: 'Incorporation license under Section 8 of the Companies Act, 2013, certifying our status as an official non-profit corporate NGO entity.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/s8.png',
    isPdf: false,
  },
  {
    title: 'PAN Card (Mahananda Foundation)',
    authority: 'Income Tax Department, Govt. of India',
    description: 'Official Permanent Account Number card registration of Mahananda Social Welfare Foundation.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/MAHANANDA-FOUNDATION-PANCARD-29072019_unlocked.pdf',
    isPdf: true,
  },
  {
    title: 'Niti Aayog Darpan Unique ID Certificate',
    authority: 'Niti Aayog, Govt. of India',
    description: 'Official registration verification certificate with NGO Darpan portal under Niti Aayog, Govt. of India.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/mahanada-Niti-Aayog-1.pdf',
    isPdf: true,
  },
  {
    title: 'Udyam Registration Certificate',
    authority: 'Ministry of Micro, Small and Medium Enterprises (MSME), Govt. of India',
    description: 'Registration certificate under the MSME classification for legal compliance and organization recognition.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/Print-_-Udyam-Registration-Certificate-MAHANANDA-FOUNDATION-1.jpg.jpeg',
    isPdf: false,
  },
  {
    title: 'ISO 9001:2015 Certification',
    authority: 'International Organization for Standardization (ISO)',
    description: 'Certificate for quality management system compliance, ensuring premium standards of NGO operation and governance.',
    url: 'https://mahanandafoundation.in/wp-content/uploads/2026/04/iso.png',
    isPdf: false,
  }
];

export default function LegalDocuments() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Back button */}
      <div className="mb-6">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-emerald-500 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
          <ShieldCheck className="h-4 w-4" />
          Government Registered NGO
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">Legal & Regulatory Documents</h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-3xl leading-relaxed">
          Mahananda Social Welfare Foundation (operating HelpBank) is a fully compliant Section 8 Corporate NGO. 
          To maintain absolute transparency with our donors and volunteer partners, we list our official tax exemptions, 
          incorporation licenses, and government certificates here.
        </p>
      </div>

      {/* Grid of Documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        {LEGAL_DOCUMENTS.map((doc, idx) => (
          <div 
            key={idx} 
            className="flex flex-col justify-between bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500 shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-snug">{doc.title}</h3>
                  <p className="text-xs text-gray-400 font-medium mt-1">{doc.authority}</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed font-medium pl-1">
                {doc.description}
              </p>
            </div>
            
            <div className="pt-6 mt-4 border-t border-gray-50 flex items-center justify-end">
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500 hover:text-emerald-600 hover:underline transition-all"
              >
                {doc.isPdf ? (
                  <>
                    <Download className="h-4 w-4" />
                    Download PDF
                  </>
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" />
                    View Certificate
                  </>
                )}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
