import React from 'react';
import { ShieldCheck } from 'lucide-react';

/**
 * Advisory Committee Quote Card for Contact Page:
 * Soft light-blue box with warm gold quotation mark and attribution matching exact Figma design.
 */
export const ContactQuote: React.FC = () => {
  return (
    <div className="bg-[#ecf4ff] rounded-[8px] p-[16px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] relative flex items-start gap-[12px]">
      <span className="font-heading font-bold text-[40px] leading-[40px] tracking-[-0.6px] text-[#e8c086] shrink-0 select-none">
        &ldquo;
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-heading italic font-normal text-[17px] leading-[27.63px] text-[#041533] mb-[12px]">
          Every enterprise transformation begins with an honest diagnostic inquiry. We
          prioritize clarity over formality.
        </p>
        <div className="flex items-center justify-between text-xs">
          <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e]">
            — ADVISORY COMMITTEE, R&amp;G THANE
          </span>
          <ShieldCheck className="w-4 h-4 text-[#af8c56] shrink-0" />
        </div>
      </div>
    </div>
  );
};

export default ContactQuote;
