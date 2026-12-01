import React from 'react';
import { Zap, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/site';

/**
 * Immediate Executive Priority Consultation Card:
 * Deep Navy card with Book Direct Call action matching exact Figma design.
 */
export const ContactQuickConsult: React.FC = () => {
  return (
    <div className="bg-[#1b2a49] text-white rounded-[8px] p-[24px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] relative overflow-hidden">
      <div className="flex items-center gap-[8px] text-[#e8c086] font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase mb-[8px]">
        <Zap className="w-3.5 h-3.5" />
        <span>EXECUTIVE PRIORITY</span>
      </div>

      <h3 className="font-heading font-bold text-[22px] leading-[32px] text-white mb-[8px]">
        Prefer an immediate consultation?
      </h3>
      <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#d8e4f1] mb-[16px]">
        Book a direct 30-minute discovery call with Mr. Sanjay Makhija, Principal Partner,
        to evaluate organizational compatibility and engagement framework.
      </p>

      <a
        href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`}
        className="w-full bg-white hover:bg-[#f7f9ff] text-[#041533] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[16px] py-[12px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-between transition-all group"
      >
        <span>Book Direct Call</span>
        <ArrowRight className="w-4 h-4 text-[#041533] group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};

export default ContactQuickConsult;
