'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Phone, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

const WHATSAPP_NUMBER = '918625893909';
const FORMATTED_PHONE = '+91 86258 93909';

const QUICK_MESSAGES = [
  { label: '🏥 Medical / Emergency Help', text: 'Hello Mahananda Foundation, I need urgent medical or emergency assistance.' },
  { label: '💝 Help with Donation / 80G', text: 'Hello, I want to donate or have questions regarding 80G tax receipt.' },
  { label: '📋 Start a Campaign', text: 'Hello Mahananda Foundation Team, I want to create a fundraising campaign for someone in need.' },
  { label: '🤝 CSR & Corporate Partnership', text: 'Hello, I want to discuss a CSR or organizational partnership with Mahananda Foundation.' },
];

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [showTeaser, setShowTeaser] = useState(false);
  const popupRef = useRef<HTMLDivElement>(null);

  // Show a gentle greeting teaser badge after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTeaser(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Close popup when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openWhatsApp = (msg?: string) => {
    const messageToSend = msg || customMessage.trim() || 'Hello Mahananda Foundation Team, I would like to get more information.';
    const encoded = encodeURIComponent(messageToSend);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={popupRef} className="fixed bottom-6 right-6 z-50 flex flex-col items-end print:hidden">
      {/* WhatsApp Chat Popup */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Chat Support"
          className="mb-4 w-[350px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white shadow-2xl border border-gray-100 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-5 duration-200"
          style={{ maxHeight: 'calc(100vh - 120px)' }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-teal-600 to-teal-700 p-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white font-bold text-lg shadow-inner">
                  HB
                </div>
                {/* Active indicator dot */}
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-teal-400 border-2 border-teal-700 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm tracking-tight">Mahananda Foundation Support</h3>
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-300" />
                </div>
                <p className="text-[11px] text-teal-100 flex items-center gap-1 font-medium">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal-300 animate-ping" />
                  Online • Typically replies in 5 mins
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close WhatsApp chat popup"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-gradient-to-b from-teal-50/40 via-white to-gray-50/50 space-y-3.5 overflow-y-auto max-h-[360px]">
            {/* System welcome bubble */}
            <div className="rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm border border-teal-100/70 text-xs text-gray-700 space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-teal-800 text-[11px] uppercase tracking-wider">
                <Sparkles className="h-3 w-3 text-teal-600" />
                <span>Mahananda Foundation Official NGO Desk</span>
              </div>
              <p className="leading-relaxed">
                Namaste! 🙏 Welcome to Mahananda Foundation.
              </p>
              <p className="leading-relaxed text-gray-600">
                How can we assist you today? Click an option below or type a message to start chatting directly on WhatsApp with our support desk.
              </p>
              <div className="pt-1 flex items-center justify-between text-[10px] text-gray-400 border-t border-gray-100">
                <span className="flex items-center gap-1">
                  <Phone className="h-3 w-3 text-teal-600" />
                  {FORMATTED_PHONE}
                </span>
                <span>Verified</span>
              </div>
            </div>

            {/* Quick Questions Chips */}
            <div className="space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 px-1">
                Frequently Asked Topics:
              </p>
              <div className="flex flex-col gap-1.5">
                {QUICK_MESSAGES.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => openWhatsApp(item.text)}
                    className="text-left text-xs bg-white hover:bg-teal-50 hover:border-teal-300 border border-gray-200/80 rounded-xl px-3 py-2 text-gray-700 transition-all flex items-center justify-between group shadow-2xs hover:shadow-sm"
                  >
                    <span className="font-medium text-gray-800 group-hover:text-teal-800">
                      {item.label}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Message Input & Action Footer */}
          <div className="p-3 bg-white border-t border-gray-100 space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your message here..."
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    openWhatsApp();
                  }
                }}
                className="flex-grow rounded-xl bg-gray-50 border border-gray-200 px-3 py-2 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
              />
              <button
                onClick={() => openWhatsApp()}
                className="h-9 w-9 rounded-xl bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-sm transition-transform active:scale-95"
                title="Send via WhatsApp"
                aria-label="Send WhatsApp message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>

            {/* Direct Instant WhatsApp Chat Button */}
            <button
              onClick={() => openWhatsApp()}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white py-2.5 px-4 text-xs font-bold shadow-md hover:shadow-lg transition-all active:scale-[0.99]"
            >
              <WhatsAppSvg className="h-4 w-4 fill-white" />
              <span>Start Chat on WhatsApp ({FORMATTED_PHONE})</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Action Trigger Button & Teaser Bubble */}
      <div className="flex items-center gap-3">
        {/* Floating Teaser Prompt (Visible when popup is closed) */}
        {!isOpen && showTeaser && (
          <div className="hidden sm:flex items-center gap-2 bg-white border border-gray-100 shadow-xl rounded-full pl-3 pr-2 py-1.5 text-xs animate-in fade-in slide-in-from-right-4 duration-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            <button
              onClick={() => {
                setIsOpen(true);
                setShowTeaser(false);
              }}
              className="font-medium text-gray-800 hover:text-teal-700 transition-colors"
            >
              Need help? <span className="font-bold text-teal-700">Chat on WhatsApp</span>
            </button>
            <button
              onClick={() => setShowTeaser(false)}
              className="text-gray-400 hover:text-gray-600 p-0.5 rounded-full hover:bg-gray-100"
              aria-label="Dismiss message"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* WhatsApp Floating Circle Button */}
        <button
          onClick={() => {
            setIsOpen((prev) => !prev);
            setShowTeaser(false);
          }}
          className={`group relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-all duration-300 active:scale-95 ${
            isOpen
              ? 'bg-gray-800 text-white rotate-90 hover:bg-gray-900'
              : 'bg-[#25D366] hover:bg-[#20ba5a] text-white hover:scale-105 shadow-teal-500/40'
          }`}
          aria-label={isOpen ? 'Close WhatsApp chat' : 'Open WhatsApp chat'}
          title="Chat on WhatsApp (+91 86258 93909)"
        >
          {/* Subtle pulse ring around the button when closed */}
          {!isOpen && (
            <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 blur-xs group-hover:opacity-50 animate-pulse pointer-events-none" />
          )}

          {isOpen ? (
            <X className="h-6 w-6 stroke-[2.5]" />
          ) : (
            <>
              <WhatsAppSvg className="h-7 w-7 fill-white transition-transform group-hover:scale-110" />
              {/* Green online badge */}
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-300 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-teal-400 border-2 border-white" />
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// Crisp official WhatsApp SVG icon
function WhatsAppSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7.02 8.48 7.02 9.68C7.02 10.88 7.89 12.04 8.01 12.2C8.13 12.37 9.72 14.82 12.16 15.87C12.74 16.12 13.19 16.27 13.54 16.38C14.12 16.57 14.65 16.54 15.07 16.48C15.54 16.41 16.51 15.89 16.71 15.32C16.92 14.75 16.92 14.26 16.86 14.16C16.8 14.05 16.64 13.99 16.4 13.87C16.16 13.75 14.98 13.17 14.76 13.09C14.54 13.01 14.38 12.97 14.22 13.21C14.06 13.46 13.6 14.05 13.46 14.21C13.32 14.37 13.18 14.39 12.94 14.27C12.7 14.15 11.93 13.9 11.01 13.08C10.29 12.44 9.8 11.65 9.66 11.41C9.52 11.17 9.65 11.04 9.77 10.92C9.88 10.81 10.02 10.63 10.14 10.49C10.26 10.35 10.3 10.25 10.38 10.09C10.46 9.92 10.42 9.78 10.36 9.66C10.3 9.54 9.84 8.41 9.65 7.94C9.46 7.49 9.27 7.55 9.13 7.54C9 7.54 8.84 7.54 8.68 7.54L8.53 7.33Z" />
    </svg>
  );
}
