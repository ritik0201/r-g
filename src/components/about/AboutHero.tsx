import React from 'react';
import { Landmark, ArrowLeftRight } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * About Hero Component:
 * Matching exact Figma design:
 * - "ABOUT R&G" eyebrow with gold indicator
 * - "Institutional Wisdom, Boutique Dedication."
 * - Description & two distinct institutional badges
 */
export const AboutHero: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] border-b border-[#dee9f6] bg-[#ecf4ff]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-[8px] mb-[10px]">
              <span className="size-[6px] rounded-full bg-[#af8c56]" />
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56]">
                ABOUT R&amp;G
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[16px]">
              Institutional Wisdom,
              <br />
              Boutique Dedication.
            </h1>
            <p className="font-body font-normal text-[#45464e] text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[29.25px] max-w-2xl">
              Aligning technology and talent with business growth. We operate as an
              extension of enterprise leadership, delivering sovereign architectural guidance
              and premier talent solutions across India.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-2.5">
            <span className="font-body text-[12px] font-semibold px-[14px] py-[6px] rounded-[2px] bg-[#d8e4f1] text-[#041533] shadow-2xs flex items-center gap-1.5">
              <Landmark className="w-3.5 h-3.5 text-[#af8c56]" /> Established 2023 • Thane
            </span>
            <span className="font-body text-[12px] font-semibold px-[14px] py-[6px] rounded-[2px] bg-white text-[#041533] border border-[#dee9f6] shadow-2xs flex items-center gap-1.5">
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#af8c56]" /> Mandate: Tech &amp; Talent Integration
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutHero;
