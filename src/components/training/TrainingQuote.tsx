import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * Training Principle Quote Component:
 * Quotation banner with Mikado Solutions accreditation pill matching exact Figma design.
 */
export const TrainingQuote: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#f7f9ff]">
      <Container>
        <div className="p-[32px] lg:p-[48px] rounded-[2px] bg-white border-l-[6px] border-[#af8c56] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex flex-col lg:flex-row lg:items-center justify-between gap-[32px]">
          {/* Left: Quote & Advisory Principle */}
          <div className="max-w-[768px] lg:pl-[16px]">
            <span
              className="text-3xl text-[#af8c56] opacity-80 leading-none block mb-[8px] select-none"
              style={{ fontFamily: 'var(--font-serif-accent)' }}
            >
              &ldquo;
            </span>
            <blockquote
              className="italic text-xl sm:text-2xl lg:text-[28px] lg:leading-[45.5px] text-[#041533] mb-[16px]"
              style={{ fontFamily: 'var(--font-serif-accent)' }}
            >
              &ldquo;Sustainable technological modernization starts with upskilling the
              engineers who build and own your core intellectual property.&rdquo;
            </blockquote>
            <div className="flex items-center gap-[12px] pt-[8px]">
              <span className="w-[24px] h-[2px] bg-[#af8c56]" />
              <span className="font-body font-semibold text-[14px] leading-[20px] tracking-[0.35px] uppercase text-[#121d26]">
                ADVISORY PRINCIPLE • TECHNICAL PRACTICE GROUP
              </span>
            </div>
          </div>

          {/* Right: Partner Accreditation Pill Card */}
          <div className="p-[20px] rounded-[2px] bg-[#ecf4ff] shrink-0 w-full lg:w-auto flex flex-col lg:items-end gap-[8px]">
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#306576]">
              PARTNER ACCREDITATION
            </span>
            <div className="flex items-center gap-[8px] text-[#041533] font-body font-bold text-[15px] leading-[24px]">
              <ShieldCheck className="w-4 h-4 text-[#af8c56] shrink-0" />
              <span>Mikado Solutions Certified Delivery</span>
            </div>
            <span className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
              Thane West Delivery Center
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TrainingQuote;
