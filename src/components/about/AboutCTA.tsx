import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';

/**
 * About CTA Component:
 * Engage R&G Advisory consultation prompt matching exact Figma design:
 * - Handshake icon + "EXECUTIVE CONSULTATION" gold eyebrow
 * - "Engage R&G Advisory" Liberation Serif heading (40px)
 * - Exact narrative copy in #d8e4f1 (18px)
 * - "Schedule with Sanjay Makhija" gold button & "Review Practice Areas" deep navy button
 */
export const AboutCTA: React.FC = () => {
  return (
    <section className="pt-[24px] bg-[#f7f9ff]">
      <div className="py-[40px] bg-[#1b2a49] text-white">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Left: Heading and Narrative */}
            <div className="max-w-[672px]">
              <div className="flex items-center gap-[8px] mb-[4px]">
                <img
                  src="/images/icon-figma-abt-cta-eye.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[16.507px] h-[15px] shrink-0"
                />
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#e8c086]">
                  EXECUTIVE CONSULTATION
                </span>
              </div>
              <h2
                className="font-bold text-3xl sm:text-[40px] sm:leading-[52px] tracking-[-1px] text-white mt-[4px] mb-[6px]"
                style={{ fontFamily: 'var(--font-serif-accent)' }}
              >
                Engage R&amp;G Advisory
              </h2>
              <p className="font-body font-normal text-base sm:text-[18px] sm:leading-[30px] text-[#d8e4f1]">
                Schedule an introduction directly with Mr. Sanjay Makhija to examine your
                enterprise roadmap, vendor posture, or tech leadership requisitions.
              </p>
            </div>

            {/* Right: Dual Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[16px] shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-[12px] bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] px-[32px] lg:px-[40px] py-[16px] rounded-[4px] transition-all shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] whitespace-nowrap"
              >
                <span>Schedule with Sanjay Makhija</span>
                <img
                  src="/images/icon-figma-abt-cal.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[13.5px] h-[15px] shrink-0"
                />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-[8px] bg-[#041533] hover:bg-[#0a192b] text-white font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[16px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-all whitespace-nowrap"
              >
                <span>Review Practice Areas</span>
                <img
                  src="/images/icon-figma-abt-arrow.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-[12px] shrink-0"
                />
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default AboutCTA;
