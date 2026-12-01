import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * High-Impact Full-Width Navy Banner CTA for Home:
 * Matches Figma node 3:4749 exactly:
 * - Background: #1b2a49, py-[40px]
 * - Overline: Plus Jakarta Sans SemiBold 11px #e8c086 "INITIATE DIALOGUE"
 * - Heading: Merriweather Bold 40px leading-[52px] tracking-[-1px] text-white
 * - Description: Plus Jakarta Sans Regular 15px leading-[24.38px] text-[#8392b6]
 * - Dual CTAs: "Book a Consultation" (#e8c086 bg, #041533 Bold 14px text, calendar icon)
 *   & "About The Firm" (#041533/60 bg, white SemiBold 14px text)
 */
export const HomeCTA: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#1b2a49] text-white">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[24px]">
          <div className="max-w-[720px] flex flex-col gap-[7.2px] pt-[6.5px]">
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#e8c086]">
              INITIATE DIALOGUE
            </span>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-white">
              Ready to Accelerate Your Enterprise Growth?
            </h2>

            <p className="font-body font-normal text-[15px] leading-[24.38px] text-[#8392b6]">
              Schedule a confidential consultation with our principal advisors. We review
              your organizational IT architecture and talent pipeline with zero
              preliminary obligations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[16px] shrink-0">
            <Link
              to="/contact"
              className="bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[16px] rounded-[2px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] inline-flex items-center justify-center gap-[8px] transition-colors whitespace-nowrap"
            >
              <span>Book a Consultation</span>
              <Calendar className="w-[15px] h-[15px] text-[#041533]" />
            </Link>

            <Link
              to="/about"
              className="bg-[#041533]/60 hover:bg-[#041533] text-white font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[16px] rounded-[2px] inline-flex items-center justify-center transition-colors whitespace-nowrap"
            >
              About The Firm
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeCTA;
