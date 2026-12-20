'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const faqs: FaqItem[] = [
    {
      question: 'How does Mahananda Foundation verify medical campaigns?',
      answer: 'Our vetting board works directly with hospital authorities to verify medical reports, doctor credentials, and cost estimates. We check identity documents (Aadhaar/PAN) of the campaign organizer before making any campaign active on our website.'
    },
    {
      question: 'Are there any platform fees or charges?',
      answer: 'Mahananda Foundation charges 0% platform fees. 100% of your contribution reaches the campaign beneficiary directly. However, standard bank payment gateway charges (usually around 1.5% - 2%) are deducted by our payment processor, Razorpay.'
    },
    {
      question: 'Can I make a donation anonymously?',
      answer: 'Yes! While donating, you can check the "Make my donation anonymous" option. This will mask your name from the public list of contributors on the campaign page, though our backend logs it securely for auditing and digital receipt generation.'
    },
    {
      question: 'How do I download my donation receipt?',
      answer: 'As soon as your payment succeeds, you will be redirected to our Success page, which features an official digital receipt. You can click the "Print Receipt" button to save it as a PDF or print it. We also send an HTML copy to your email address.'
    },
    {
      question: 'Is my payment secure on Mahananda Foundation?',
      answer: 'Absolutely. We do not store any card numbers or net banking passwords. All payments are processed through Razorpay, which is fully compliant with PCI-DSS security standards and uses secure SSL encryption.'
    },
    {
      question: 'Can I request a refund if I donate to the wrong campaign?',
      answer: 'Since funds are disbursed directly to beneficiaries, refunds are generally not possible. However, if the campaign has not yet been closed or disbursed, you can contact our support desk at support@mahanandafoundation.org with your transaction details for assistance.'
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 flex-grow">
      {/* Header */}
      <div className="text-center space-y-4 mb-16">
        <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight flex items-center justify-center gap-2">
          <HelpCircle className="h-8 w-8 text-teal-500 shrink-0" />
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-lg mx-auto">
          Find quick answers to common questions about donation processing, tax receipts, and campaign validation.
        </p>
      </div>

      {/* Accordions */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-gray-900 text-sm sm:text-base hover:bg-teal-50/10 transition-colors"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 text-teal-500 shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="px-6 pb-5 pt-1 text-xs sm:text-sm leading-relaxed text-gray-500 border-t border-gray-50/50 animate-in slide-in-from-top duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
