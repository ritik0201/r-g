import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

/**
 * Enterprise Footer:
 * Consistent #1b2a49 institutional navy footer matching Figma across mobile and desktop.
 */
export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#1b2a49] text-white border-t border-[#041533]/40 pt-10 pb-[84px] md:pb-6">
      <div className="container-page">
        {/* =========================================================================
            FOOTER GRID (Responsive stacked on mobile, 4-column desktop Figma 3:4767)
           ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-[24px] pb-[32px] sm:pb-[40px] border-b border-white/10">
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

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-[16px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] leading-[20px] text-[#8392b6] font-body">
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
