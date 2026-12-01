import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

/**
 * Enterprise Footer:
 * - Desktop: 4-column institutional navy footer matching Figma.
 * - Mobile: Clean light-background layout with Thane Office card matching exact mobile screenshot.
 */
export const Footer: React.FC = () => {
  return (
    <footer className="w-full sm:bg-[#1b2a49] sm:text-white bg-[#fbf9f5] text-slate-800 border-t border-slate-200 sm:border-[#041533]/40 pt-10 pb-20 sm:pb-6">
      <div className="container-page">
        {/* =========================================================================
            DESKTOP FOOTER GRID (Matches Figma 3:4767 exactly)
           ========================================================================= */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-12 gap-[24px] pb-[40px] border-b border-white/10">
          {/* Col 1: Brand & Headquarters */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-[16px]">
            <Link
              to="/"
              className="inline-flex items-center group focus-visible:outline-white"
              aria-label="R&G Consultancy Services Home"
            >
              <BrandLogo theme="dark" size="md" />
            </Link>

            <p className="font-body text-[13px] leading-[20px] text-[#d8e4f1] max-w-xs text-left">
              Aligning technology and talent with business growth.
            </p>

            <div className="space-y-2 text-[13px] leading-[20px] text-[#8392b6] font-body">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8392b6] shrink-0 mt-1" />
                <span className="leading-[20px] text-[#8392b6]">
                  Ghodbunder Road / Lodha iThink Techno Campus, Thane West, Maharashtra, India
                </span>
              </div>
              <div className="flex items-center gap-2 pt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#8392b6] shrink-0" />
                <a
                  href="tel:+912258942100"
                  className="hover:text-white transition-colors text-[#8392b6]"
                >
                  +91 (022) 5894 2100
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3 space-y-[12px]">
            <h4 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.7px] uppercase text-white">
              NAVIGATION
            </h4>
            <ul className="space-y-[8px] text-[13px] leading-[20px] font-body">
              {[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: 'Training', href: '/training' },
                { label: 'About & Partners', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#d8e4f1] hover:text-white transition-colors inline-flex items-center"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Practice Areas */}
          <div className="lg:col-span-3 space-y-[12px]">
            <h4 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.7px] uppercase text-white">
              PRACTICE AREAS
            </h4>
            <ul className="space-y-[8px] text-[13px] leading-[20px] font-body">
              {[
                { label: 'IT Consultancy', href: '/services#it-consultancy' },
                { label: 'HR & Executive Staffing', href: '/services#hr-staffing' },
                { label: 'Software Projects', href: '/services#software-projects' },
                { label: 'Corporate IT Training', href: '/services#corporate-training' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-[#d8e4f1] hover:text-white transition-colors inline-flex items-center"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Strategic Alliances & SLA */}
          <div className="lg:col-span-3 space-y-[12px]">
            <h4 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.7px] uppercase text-white">
              STRATEGIC ALLIANCES
            </h4>
            <ul className="space-y-[8px] text-[13px] leading-[20px] text-[#d8e4f1] font-body">
              <li className="hover:text-white transition-colors">Talent Corner HR Services</li>
              <li className="hover:text-white transition-colors">Simplified IT Solutions</li>
              <li className="hover:text-white transition-colors">Mikado Solutions</li>
            </ul>

            <div className="p-[12px] bg-[#041533]/40 rounded-[4px] space-y-[4px]">
              <div className="flex items-center gap-[8px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#e8c086] shrink-0" />
                <span className="text-[11px] leading-[14px] font-body font-medium uppercase tracking-[0.88px] text-[#e8c086]">
                  SLA GUARANTEE
                </span>
              </div>
              <p className="text-[13px] leading-[20px] text-white font-body text-left">
                Response within 1 business day
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            MOBILE-SPECIFIC LIGHT FOOTER LAYOUT (Matching mobile screenshot)
           ========================================================================= */}
        <div className="sm:hidden space-y-5 pb-6">
          {/* Brand header on mobile */}
          <div className="text-right">
            <h3 className="font-heading font-black text-xl text-primary leading-tight">
              R&amp;G
              <br />
              Consultancy
            </h3>
          </div>

          <p className="text-xs text-slate-600 italic leading-relaxed">
            &ldquo;Aligning technology and talent with business growth.&rdquo;
          </p>

          {/* Nav links row */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-semibold text-slate-700">
            <Link to="/" className="hover:text-[#caa264] transition-colors">
              Home
            </Link>
            <Link to="/services" className="hover:text-[#caa264] transition-colors">
              Services
            </Link>
            <Link to="/training" className="hover:text-[#caa264] transition-colors">
              Training
            </Link>
            <Link to="/about" className="hover:text-[#caa264] transition-colors">
              About &amp; Partners
            </Link>
            <Link to="/contact" className="hover:text-[#caa264] transition-colors">
              Contact
            </Link>
          </div>

          {/* Thane Office Box matching mobile screenshot */}
          <div className="w-full bg-[#edf5fd] rounded-none p-4 text-left border border-sky-100 space-y-1 shadow-2xs">
            <span className="text-xs font-bold text-primary block">
              Thane Office
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lodha iThink Techno Campus, Thane (W), Maharashtra 400607
            </p>
            <a
              href="tel:+912258942100"
              className="text-xs font-semibold text-sky-800 hover:text-primary transition-colors block pt-0.5"
            >
              +91 (022) 5894 2100
            </a>
          </div>

          {/* Legal and Copyright on mobile */}
          <div className="pt-2 text-[11px] text-slate-500 space-y-1">
            <div className="flex items-center gap-3">
              <Link to="/contact" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <span>|</span>
              <Link to="/contact" className="hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
            <p>© 2024 R&amp;G Consultancy Services. All rights reserved.</p>
          </div>
        </div>

        {/* Desktop Bottom Bar (Hidden on mobile) */}
        <div className="hidden sm:flex pt-[16px] flex-row items-center justify-between gap-3 text-[13px] leading-[20px] text-[#8392b6] font-body">
          <p className="text-left">© 2024 R&amp;G Consultancy Services. All rights reserved.</p>
          <div className="flex items-center gap-[24px]">
            <Link to="/contact" className="hover:text-white transition-colors py-1">
              Privacy Policy
            </Link>
            <span className="text-[#75777e]" aria-hidden="true">
              |
            </span>
            <Link to="/contact" className="hover:text-white transition-colors py-1">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
