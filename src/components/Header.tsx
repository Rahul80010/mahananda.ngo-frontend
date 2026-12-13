'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, HeartHandshake, ShieldCheck } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const desktopNavLinks = [
    { name: 'About Us', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Success Stories', href: '/success-stories' },
    { name: 'CSR', href: '/csr' },
    { name: 'Legal', href: '/legal' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ];

  const mobileNavLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Success Stories', href: '/success-stories' },
    { name: 'CSR Partners', href: '/csr' },
    { name: 'Legal Documents', href: '/legal' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ];

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md transition-all duration-200">
      {/* Top Trust Strip */}
      <div className="bg-teal-900 text-teal-50 text-[11px] font-medium py-1.5 px-4">
        <div className="mx-auto max-w-7xl flex items-center justify-center sm:justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-400 shrink-0" />
            <span>80G &amp; 12A Certified Section 8 NGO • 100% Verified Campaigns</span>
          </span>
          <span className="hidden sm:inline text-teal-200">
            Mahananda Social Welfare Foundation • Pune, India
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center shrink-0 mr-2 lg:mr-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-700 to-teal-900 shadow-sm shadow-teal-900/20 group-hover:scale-105 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 32 32" fill="none">
                  <path d="M16 24C16 24 7.5 18.2 7.5 12.2C7.5 9.7 9.5 7.7 12 7.7C13.7 7.7 15.2 8.7 16 10.1C16.8 8.7 18.3 7.7 20 7.7C22.5 7.7 24.5 9.7 24.5 12.2C24.5 18.2 16 24 16 24Z" fill="#ffffff"/>
                  <circle cx="16" cy="13.5" r="2.4" fill="#f59e0b"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base xl:text-lg font-extrabold text-slate-900 tracking-tight">
                  Mahananda<span className="text-teal-700"> Foundation</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-amber-600">
                  Social Welfare NGO
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 flex-grow justify-center">
            {desktopNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs xl:text-sm font-semibold transition-colors duration-200 whitespace-nowrap py-1 border-b-2 ${
                  isActive(link.href)
                    ? 'text-teal-700 border-amber-500 font-bold'
                    : 'text-slate-600 border-transparent hover:text-teal-700'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/apply-for-help"
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3.5 py-2 text-xs xl:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                isActive('/apply-for-help')
                  ? 'bg-amber-50 text-amber-800 border-amber-400 font-bold shadow-sm'
                  : 'border-amber-200 bg-amber-50/80 text-amber-800 hover:bg-amber-100 hover:border-amber-300'
              }`}
            >
              <HeartHandshake className="h-4 w-4 text-amber-600 shrink-0" />
              <span>Apply for Help</span>
            </Link>
            <Link
              href="/campaigns"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-teal-700 px-4 py-2 text-xs xl:text-sm font-semibold text-white shadow-md shadow-teal-700/20 hover:bg-teal-800 hover:shadow-lg hover:shadow-teal-700/30 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Donate Now</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-stone-100 hover:text-slate-900 focus:outline-none transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div className="lg:hidden border-t border-stone-100 bg-white shadow-xl animate-in slide-in-from-top duration-200" id="mobile-menu">
          <div className="space-y-1 px-4 py-4">
            {mobileNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'bg-teal-50 text-teal-800 font-bold'
                    : 'text-slate-700 hover:bg-stone-50 hover:text-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-4 space-y-2.5 px-1 pt-3 border-t border-stone-100">
              <Link
                href="/apply-for-help"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-amber-300 bg-amber-50 py-3 text-center text-sm font-bold text-amber-800 hover:bg-amber-100 transition-all"
              >
                <HeartHandshake className="h-4 w-4" />
                <span>Apply for Help</span>
              </Link>
              <Link
                href="/campaigns"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-teal-700 py-3 text-center text-sm font-bold text-white shadow-md hover:bg-teal-800 transition-all"
              >
                <span>Donate Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
