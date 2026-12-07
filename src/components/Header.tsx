'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, HeartHandshake } from 'lucide-react';
import { DONATE_URL } from '../utils/constants';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Desktop navigation links (clean, concise labels to prevent overflow)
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

  // Mobile navigation links (includes Home)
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
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md transition-all duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo with explicit right margin so it never collides with nav items */}
          <div className="flex items-center shrink-0 mr-2 lg:mr-6">
            <Link href="/" className="flex items-center gap-2 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src="/logo.png" 
                alt="HelpBank Logo" 
                className="h-9 w-auto object-contain rounded-lg group-hover:scale-105 transition-transform duration-200" 
              />
              <span className="text-xl font-bold text-gray-900 tracking-tight">
                Help<span className="text-emerald-500">Bank</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation (visible on large screens lg >= 1024px) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 flex-grow justify-center">
            {desktopNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs xl:text-sm font-semibold transition-colors duration-200 whitespace-nowrap ${
                  isActive(link.href)
                    ? 'text-emerald-600 font-bold'
                    : 'text-gray-600 hover:text-emerald-500'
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
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-1.5 xl:px-3.5 xl:py-2 text-xs xl:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
                isActive('/apply-for-help')
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-400 font-bold shadow-sm'
                  : 'border-emerald-200 bg-emerald-50/70 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300'
              }`}
            >
              <HeartHandshake className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Apply for Help</span>
            </Link>
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-1.5 xl:px-4 xl:py-2 text-xs xl:text-sm font-semibold text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Donate Now</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>

          {/* Mobile Menu Button (visible on screens < 1024px) */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-xl p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-none transition-colors"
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
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-xl animate-in slide-in-from-top duration-200" id="mobile-menu">
          <div className="space-y-1 px-4 py-4">
            {mobileNavLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? 'bg-emerald-50 text-emerald-600 font-bold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="mt-4 space-y-2.5 px-1 pt-3 border-t border-gray-100">
              <Link
                href="/apply-for-help"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 py-3 text-center text-sm font-bold text-emerald-700 hover:bg-emerald-100 transition-all"
              >
                <HeartHandshake className="h-4 w-4" />
                <span>Apply for Help</span>
              </Link>
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-center text-sm font-bold text-white shadow-md hover:bg-emerald-600 transition-all"
              >
                <span>Donate Now</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
