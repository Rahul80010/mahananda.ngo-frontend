import React from 'react';
import Link from 'next/link';
import { Heart, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const categories = [
    { name: 'Medical', href: '/campaigns?category=Medical' },
    { name: 'Education', href: '/campaigns?category=Education' },
    { name: 'Emergency', href: '/campaigns?category=Emergency' },
    { name: 'Child Care', href: '/campaigns?category=Child Care' },
    { name: 'Animal Care', href: '/campaigns?category=Animal Care' },
    { name: 'Disaster Relief', href: '/campaigns?category=Disaster Relief' },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Active Campaigns', href: '/campaigns' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
  ];

  return (
    <footer className="w-full border-t border-gray-100 bg-gray-50 text-gray-600">
      {/* Top Banner (CTA) */}
      <div className="border-b border-gray-200 bg-emerald-500/5 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Mahandana Social Welfare Foundation</h3>
              <p className="text-sm text-gray-600 mt-1">An initiative dedicated to rebuilding lives, fostering empowerment, and creating opportunities.</p>
            </div>
            <div className="flex gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-600 hover:text-emerald-700 hover:underline"
              >
                Become a Volunteer Partner
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-200 pb-12">
          {/* Column 1: Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200">
                <Heart className="h-4.5 w-4.5 fill-current" />
              </div>
              <span className="text-lg font-bold text-gray-900 tracking-tight">
                Help<span className="text-emerald-500">Bank</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-gray-500">
              HelpBank is a social rehabilitation and economic empowerment platform, run as an initiative of Mahandana Social Welfare Foundation (Section 8 Corporate NGO).
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-emerald-500 transition-colors">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-emerald-500 transition-colors">
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-emerald-500 transition-colors">
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-6">Welfare Explore</h4>
            <ul className="space-y-4 text-xs font-medium">
              <li><Link href="/" className="hover:text-emerald-600 transition-colors">Home</Link></li>
              <li><Link href="/programs" className="hover:text-emerald-600 transition-colors">Core Programs</Link></li>
              <li><Link href="/how-it-works" className="hover:text-emerald-600 transition-colors">How It Works</Link></li>
              <li><Link href="/success-stories" className="hover:text-emerald-600 transition-colors">Success Stories</Link></li>
              <li><Link href="/csr" className="hover:text-emerald-600 transition-colors">CSR Corporate Partners</Link></li>
              <li><Link href="/about" className="hover:text-emerald-600 transition-colors">About Our Foundation</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal Policy list */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-6">NGO Policies</h4>
            <ul className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <li><Link href="/privacy" className="hover:text-emerald-600 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-emerald-600 transition-colors">Terms of Use</Link></li>
                <li><Link href="/refund-policy" className="hover:text-emerald-600 transition-colors">Refund Policy</Link></li>
                <li><Link href="/cancellation-policy" className="hover:text-emerald-600 transition-colors">Cancellation</Link></li>
                <li><Link href="/donation-policy" className="hover:text-emerald-600 transition-colors">Donations</Link></li>
                <li><Link href="/disclaimer" className="hover:text-emerald-600 transition-colors">Disclaimer</Link></li>
                <li><Link href="/cookie-policy" className="hover:text-emerald-600 transition-colors">Cookies</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-emerald-600 transition-colors">Shipping</Link></li>
                <li><Link href="/grievance-policy" className="hover:text-emerald-600 transition-colors">Grievance</Link></li>
                <li><Link href="/child-protection-policy" className="hover:text-emerald-600 transition-colors">Child Safety</Link></li>
                <li className="col-span-2"><Link href="/legal" className="hover:text-emerald-600 transition-colors">Legal & Regulatory Documents</Link></li>
                <li className="col-span-2"><Link href="/transparency-policy" className="hover:text-emerald-600 transition-colors">Transparency Disclosure</Link></li>
              </div>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-6">Registered Address</h4>
            <ul className="space-y-4 text-xs">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-gray-600 leading-relaxed">
                  Mahandana Social Welfare Foundation,<br />
                  12, Premium Business Park, Koramangala,<br />
                  Bengaluru, Karnataka - 560034
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span className="text-gray-600">+91 96371 22391</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <span className="text-gray-600">support@mahandana.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust & Bank Account Details Cards */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs leading-relaxed">
          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 uppercase tracking-wider">Registration Details</h5>
            <p className="text-gray-500">
              <strong>NGO Trust Reg No:</strong> MND-SWF-2026/8947<br />
              <strong>PAN Number:</strong> AAATM2689M<br />
              <strong>Tax Exemption:</strong> 80G & 12A Compliant
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 uppercase tracking-wider">Direct Bank Transfer</h5>
            <p className="text-gray-500">
              <strong>Bank:</strong> State Bank of India<br />
              <strong>Account:</strong> 40928492049<br />
              <strong>IFSC Code:</strong> SBIN0001234
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-bold text-gray-900 uppercase tracking-wider">Foundation Trustees</h5>
            <p className="text-gray-500">
              <strong>Founder Director:</strong> Mr. Rajesh Kumar Nayak<br />
              <strong>Trustee Director:</strong> Mrs. Sunita Devi Nayak<br />
              <strong>Trust Office:</strong> Bengaluru Corporate Office
            </p>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-400">
          <p>© {currentYear} Mahandana Social Welfare Foundation. All rights reserved. HelpBank is a registered trademark.</p>
          <p>Hope for Every Family. Opportunity for Every Dream. Dignity for Every Life.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
