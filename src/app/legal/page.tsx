'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, ExternalLink, FileText, ShieldCheck } from 'lucide-react';

interface LegalDoc {
  title: string;
  subtitle: string;
  badge: string;
  docUrl: string;
  fileName: string;
}

const LEGAL_DOCUMENTS: LegalDoc[] = [
  {
    title: 'CSR-1 Registration Certificate',
    subtitle: 'MCA Approval for CSR Activities (Reg. No: CSR00081385)',
    badge: 'Ministry of Corporate Affairs',
    docUrl: '/documents/csr-certificate.pdf',
    fileName: 'Mahananda-CSR-Certificate.pdf',
  },
  {
    title: '80G Tax Exemption Certificate',
    subtitle: 'Form 10AC Approval (URN: AAMCM8436BF20214)',
    badge: 'Income Tax Dept.',
    docUrl: '/documents/80g-certificate.pdf',
    fileName: 'Mahananda-80G-Certificate.pdf',
  },
  {
    title: '12A Registration Certificate',
    subtitle: 'Form 10AC Registration (URN: AAMCM8436BE20216)',
    badge: 'Income Tax Dept.',
    docUrl: '/documents/12a-certificate.pdf',
    fileName: 'Mahananda-12A-Certificate.pdf',
  },
  {
    title: 'ISO 9001:2015 Certificate',
    subtitle: 'Quality Management System (Cert. No: 231035)',
    badge: 'Quality Compliance',
    docUrl: '/documents/iso-9001-2015-certificate.pdf',
    fileName: 'Mahananda-ISO-9001-2015.pdf',
  },
  {
    title: 'NGO Darpan (NITI Aayog)',
    subtitle: 'Unique ID: MH/2021/0284867 • Reg: U85300PN2019NPL185736',
    badge: 'NITI Aayog',
    docUrl: '/documents/ngo-darpan-certificate.pdf',
    fileName: 'Mahananda-NGO-Darpan.pdf',
  },
  {
    title: 'Certificate of Incorporation',
    subtitle: 'CIN: U85300PN2019NPL185736 • Inc. Date: 29 Jul 2019',
    badge: 'Ministry of Corporate Affairs',
    docUrl: '/documents/certificate-of-incorporation.pdf',
    fileName: 'Mahananda-Certificate-of-Incorporation.pdf',
  },
  {
    title: 'Section 8 License',
    subtitle: 'Licence No: 115239 • RoC Pune (17 Jun 2019)',
    badge: 'Ministry of Corporate Affairs',
    docUrl: '/documents/section-8-license.pdf',
    fileName: 'Mahananda-Section-8-License.pdf',
  },
  {
    title: 'PAN Card (e-PAN)',
    subtitle: 'PAN: AAMCM8436B • Date of Incorporation: 29/07/2019',
    badge: 'Income Tax Dept.',
    docUrl: '/documents/pan-card.pdf',
    fileName: 'Mahananda-PAN-Card.pdf',
  },
  {
    title: 'Maazarojgar Training Program',
    subtitle: 'Skill Development & Self-Employment Initiative',
    badge: 'Program Brochure',
    docUrl: '/documents/maazarojgar-program.pdf',
    fileName: 'Mahananda-Maazarojgar-Program.pdf',
  },
];

export default function LegalDocuments() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 flex-grow">
      {/* Back button */}
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-teal-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="space-y-4 mb-12 text-center md:text-left">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 border border-teal-100 px-3 py-1 text-xs font-semibold text-teal-700">
          <ShieldCheck className="h-4 w-4" />
          Government Registered Section 8 NGO • PAN: AAMCM8436B
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
          Legal &amp; Regulatory Documents
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-3xl leading-relaxed">
          Mahananda Social Welfare Foundation (operating Mahananda Foundation) is a fully compliant Section 8 Corporate NGO.
          To maintain absolute transparency with our donors and volunteer partners, our legal certificates, registrations,
          and official policy documents are publicly available for anyone to review, verify, and download.
        </p>
      </div>

      {/* Grid of Documents */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {LEGAL_DOCUMENTS.map((doc, idx) => (
          <div
            key={idx}
            className="flex flex-col bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200"
          >
            {/* PDF Preview Box */}
            <div className="relative bg-slate-50 border-b border-gray-100 h-72 overflow-hidden">
              <iframe
                src={`${doc.docUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={`${doc.title} Preview`}
                className="w-full h-full border-0 pointer-events-none"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-teal-700 border border-teal-100 shadow-sm">
                <FileText className="h-3 w-3" />
                {doc.badge}
              </span>
            </div>

            {/* Document Details */}
            <div className="p-6 flex flex-col flex-grow justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 leading-snug">{doc.title}</h3>
                <p className="text-sm text-gray-500 font-medium mt-1">{doc.subtitle}</p>
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href={doc.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold py-2.5 px-4 rounded-xl transition-all shadow-sm"
                >
                  <ExternalLink className="h-4 w-4" />
                  View PDF
                </a>
                <a
                  href={doc.docUrl}
                  download={doc.fileName}
                  className="inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-2.5 px-3.5 rounded-xl transition-all"
                  title={`Download ${doc.title}`}
                >
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
