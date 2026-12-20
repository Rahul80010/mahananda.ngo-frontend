import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight, Heart } from 'lucide-react';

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

  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-300">
      {/* Top Banner (CTA) */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-teal-950 via-slate-900 to-teal-950 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-white">Mahananda Social Welfare Foundation</h3>
              <p className="text-sm text-slate-300 mt-1">
                An initiative dedicated to rebuilding lives, fostering empowerment, and creating verifiable social impact.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/donate"
                className="inline-flex items-center gap-1.5 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-500 transition-colors shadow-lg shadow-teal-600/20"
              >
                <Heart className="h-4 w-4 fill-current" />
                Donate Now
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/10"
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-slate-800 pb-12">
          {/* Column 1: Info */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2.5 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.webp"
                alt="Mahananda Foundation Logo"
                className="h-10 w-auto object-contain rounded-lg bg-white p-1 group-hover:scale-105 transition-transform duration-200"
              />
              <span className="text-lg font-bold text-white tracking-tight">
                Mahananda <span className="text-teal-400">Foundation</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-400">
              Mahananda Foundation is a social rehabilitation and economic empowerment platform, operating as a Section 8 non-profit organization committed to transparent welfare.
            </p>
            <div className="flex items-center gap-4 text-slate-400">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <TwitterIcon className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6">Welfare Explore</h4>
            <ul className="space-y-4 text-xs font-medium text-slate-400">
              <li><Link href="/" className="hover:text-amber-400 transition-colors">Home</Link></li>
              <li><Link href="/programs" className="hover:text-amber-400 transition-colors">Core Programs</Link></li>
              <li><Link href="/how-it-works" className="hover:text-amber-400 transition-colors">How It Works</Link></li>
              <li><Link href="/success-stories" className="hover:text-amber-400 transition-colors">Success Stories</Link></li>
              <li><Link href="/csr" className="hover:text-amber-400 transition-colors">CSR Corporate Partners</Link></li>
              <li><Link href="/about" className="hover:text-amber-400 transition-colors">About Our Foundation</Link></li>
            </ul>
          </div>

          {/* Column 3: Legal Policy list */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6">NGO Policies</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <li><Link href="/privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-amber-400 transition-colors">Terms of Use</Link></li>
                <li><Link href="/refund-policy" className="hover:text-amber-400 transition-colors">Refund Policy</Link></li>
                <li><Link href="/cancellation-policy" className="hover:text-amber-400 transition-colors">Cancellation</Link></li>
                <li><Link href="/donation-policy" className="hover:text-amber-400 transition-colors">Donations</Link></li>
                <li><Link href="/disclaimer" className="hover:text-amber-400 transition-colors">Disclaimer</Link></li>
                <li><Link href="/cookie-policy" className="hover:text-amber-400 transition-colors">Cookies</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-amber-400 transition-colors">Shipping</Link></li>
                <li><Link href="/grievance-policy" className="hover:text-amber-400 transition-colors">Grievance</Link></li>
                <li><Link href="/child-protection-policy" className="hover:text-amber-400 transition-colors">Child Safety</Link></li>
                <li className="col-span-2"><Link href="/legal" className="hover:text-amber-400 transition-colors">Legal &amp; Regulatory Documents</Link></li>
                <li className="col-span-2"><Link href="/transparency-policy" className="hover:text-amber-400 transition-colors">Transparency Disclosure</Link></li>
              </div>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-6">Registered Address</h4>
            <ul className="space-y-4 text-xs text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Mahananda Social Welfare Foundation,<br />
                  Survey no - 130 /3 Dehugaon,<br />
                  Pune - 412109
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <span>+91 8625893909</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                <span>support@mahanandafoundation.org</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust & Bank Account Details Cards */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs leading-relaxed">
          <div className="space-y-2 rounded-2xl bg-slate-900/70 border border-slate-800 p-5">
            <h5 className="font-bold text-white uppercase tracking-wider">Registration Details</h5>
            <p className="text-slate-400">
              <strong className="text-slate-200">CIN:</strong> U85300PN2019NPL185736<br />
              <strong className="text-slate-200">PAN Number:</strong> AAMCM8436B<br />
              <strong className="text-slate-200">Tax Exemption:</strong> 80G &amp; 12A Compliant
            </p>
          </div>
          <div className="space-y-2 rounded-2xl bg-slate-900/70 border border-slate-800 p-5">
            <h5 className="font-bold text-white uppercase tracking-wider">Direct Bank Transfer</h5>
            <p className="text-slate-400">
              <strong className="text-slate-200">Account Name:</strong> Mahananda Social Welfare Foundation<br />
              <strong className="text-slate-200">Account No:</strong> 251005395413<br />
              <strong className="text-slate-200">Bank:</strong> Suryoday Small Finance Bank<br />
              <strong className="text-slate-200">Branch:</strong> Sadashiv Peth, Pune<br />
              <strong className="text-slate-200">IFSC Code:</strong> SURY0000017
            </p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-400 hover:text-teal-300 pt-1"
            >
              Donate Online via UPI / Cards (Razorpay) →
            </Link>
          </div>
          <div className="space-y-2 rounded-2xl bg-slate-900/70 border border-slate-800 p-5">
            <h5 className="font-bold text-white uppercase tracking-wider">Foundation Office</h5>
            <p className="text-slate-400">
              <strong className="text-slate-200">Organization:</strong> Mahananda Social Welfare Foundation<br />
              <strong className="text-slate-200">Office:</strong> Premium Business Hub, Pune, Maharashtra - 411001
            </p>
          </div>
        </div>

        {/* Bottom Legal Copyright */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {currentYear} Mahananda Social Welfare Foundation. All rights reserved.</p>
          <p>Hope for Every Family. Opportunity for Every Dream. Dignity for Every Life.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
