import React from 'react';
import { Container } from '@/components/common/Container';

/**
 * About Hero Component:
 * Matching exact Figma design:
 * - "ABOUT R&G" eyebrow with #e8c086 dot and #306576 teal label
 * - "Institutional Wisdom, Boutique Dedication." (56px Merriweather Bold)
 * - Description & two institutional badges with exact Figma SVG icons
 */
export const AboutHero: React.FC = () => {
  return (
    <section className="pt-[40px] pb-[24px] bg-[#f7f9ff]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[768px]">
            <div className="flex items-center gap-[6px] mb-[8px]">
              <span className="size-[10px] rounded-[12px] bg-[#e8c086] shrink-0" />
              <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#306576]">
                ABOUT R&amp;G
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[56px] lg:leading-[68px] tracking-[-1.4px] text-[#041533] mb-[8px]">
              Institutional Wisdom,
              <br />
              Boutique Dedication.
            </h1>
            <p className="font-body font-normal text-[#45464e] text-base sm:text-[18px] leading-[29.25px] max-w-[672px]">
              Aligning technology and talent with business growth. We operate as an
              extension of enterprise leadership, delivering sovereign architectural guidance
              and premier talent solutions across India.
            </p>
          </div>
          <div className="flex flex-wrap lg:flex-col lg:items-end gap-[8px] shrink-0">
            <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] px-[16px] py-[8px] rounded-[4px] bg-[#e4effc] text-[#041533] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] inline-flex items-center gap-[8px]">
              <img
                src="/images/icon-figma-abt-campus.svg"
                alt=""
                aria-hidden="true"
                className="w-[13.333px] h-[12px] shrink-0"
              />
              <span>Established 2023 • Thane</span>
            </span>
            <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] px-[16px] py-[8px] rounded-[4px] bg-[#dee9f6] text-[#041533] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] inline-flex items-center gap-[8px]">
              <img
                src="/images/icon-figma-abt-swap.svg"
                alt=""
                aria-hidden="true"
                className="w-[13.333px] h-[12px] shrink-0"
              />
              <span>Mandate: Tech &amp; Talent Integration</span>
            </span>
          </div>
        </div>
        <div className="bg-[#d8e4f1] h-px w-full mt-[40px]" />
      </Container>
    </section>
  );
};

export default AboutHero;
