import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { fadeUpVariant } from '@/lib/motion';

/**
 * Home Hero Component:
 * Exact Figma Desktop (3:4390 / 3:4391) & Responsive Mobile Layout:
 * - Overline: 24px #af8c56 bar + Plus Jakarta Sans SemiBold 11px "CONSULTING & ADVISORY • EST. 2023"
 * - Headline: Merriweather Bold 56px #041533 ("Technology. Talent.") + Liberation/Tinos Italic #af8c56 ("Growth.")
 * - Supporting text: Plus Jakarta Sans Regular 18px #45464e
 * - Dual CTAs: #041533 primary button ("Our Services →") & white secondary button ("Talk to Us")
 * - Executive Metric Trust Strip: 35+, MMR, 100% in Merriweather Bold 22px + Plus Jakarta Sans Medium 11px
 * - Right boardroom photo (#e4effc frame) with vignette overlay and Floating Editorial Tag ("INSTITUTIONAL RIGOR")
 */
export const HomeHero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative w-full pt-[96px] pb-[40px] sm:pt-[108px] sm:pb-[48px] lg:pt-[120px] lg:pb-[48px] bg-[#F7F9FF] overflow-hidden"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[24px] items-center">
          {/* Left Column: Editorial Proposition & Authority (7 cols) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start z-10 w-full lg:pr-[24px]"
          >
            {/* Overline Metadata */}
            <div className="flex items-center gap-[12px] pb-[8px]">
              <span
                className="w-[24px] h-[2px] bg-[#af8c56] shrink-0"
                aria-hidden="true"
              />
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56]">
                CONSULTING &amp; ADVISORY • EST. 2023
              </span>
            </div>

            {/* Commanding Headline */}
            <h1 className="font-heading font-bold text-[#041533] text-[27px] xs:text-[30px] sm:text-5xl lg:text-[56px] leading-[1.18] lg:leading-[68px] tracking-[-0.8px] sm:tracking-[-1.4px] pb-[16px]">
              <span className="whitespace-nowrap sm:whitespace-normal">
                Technology. <br className="hidden sm:inline" />
                Talent.
              </span>
              <br />
              <span
                className="italic font-normal text-[#af8c56]"
                style={{ fontFamily: 'var(--font-serif-accent)' }}
              >
                Growth.
              </span>
            </h1>

            {/* Supporting Statement */}
            <p className="font-body font-normal text-[#45464e] text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[29.25px] max-w-[580px] pb-[24px]">
              Aligning technology and talent with business growth. Strategic advisory and
              disciplined execution for expanding enterprises across Mumbai, Thane, and beyond.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-wrap items-center gap-[16px] pb-[32px] lg:pb-[40px] w-full sm:w-auto">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-[8px] bg-[#041533] hover:bg-[#1b2a49] text-white font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[14px] rounded-[2px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors"
              >
                <span>Our Services</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-white hover:bg-[#f7f9ff] text-[#041533] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[14px] rounded-[2px] border border-[#dee9f6] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors"
              >
                Talk to Us
              </Link>
            </div>

            {/* Executive Metric Trust Strip */}
            <div className="bg-white/80 p-[16px] rounded-[4px] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] border border-[#dee9f6]/60 w-full">
              <div className="grid grid-cols-3 gap-[16px] items-start">
                <div className="flex flex-col">
                  <span className="font-heading font-bold text-[20px] sm:text-[22px] leading-[32px] text-[#041533]">
                    35+
                  </span>
                  <span className="font-body font-medium text-[10px] sm:text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e] mt-[4px]">
                    YEARS ADVISORY LEADERSHIP
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="font-heading font-bold text-[20px] sm:text-[22px] leading-[32px] text-[#041533]">
                    MMR
                  </span>
                  <span className="font-body font-medium text-[10px] sm:text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e] mt-[4px]">
                    THANE &amp; MUMBAI CORE HUB
                  </span>
                </div>

                <div className="flex flex-col">
                  <span className="font-heading font-bold text-[20px] sm:text-[22px] leading-[32px] text-[#041533]">
                    100%
                  </span>
                  <span className="font-body font-medium text-[10px] sm:text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e] mt-[4px]">
                    END-TO-END GOVERNANCE
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Boardroom Visual Anchor (5 cols) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 relative w-full flex justify-center"
          >
            <div className="relative w-full rounded-[4px] overflow-hidden bg-[#e4effc] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] h-[420px] sm:h-[500px] lg:h-[599px]">
              <img
                src="/images/hero-boardroom-clean.png"
                alt="R&G Strategic Executive Consulting Meeting"
                className="w-full h-full object-cover object-center"
                loading="eager"
              />

              {/* Architectural Understated Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#041533]/80 via-[#041533]/20 to-transparent pointer-events-none" />

              {/* Floating Editorial Tag */}
              <div className="absolute bottom-[24px] left-[24px] right-[24px] z-10 backdrop-blur-[12px] bg-white/95 p-[16px] rounded-[2px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] flex items-center gap-[12px]">
                <div className="bg-[#1b2a49] size-[40px] rounded-[2px] flex items-center justify-center shrink-0">
                  <img
                    src="/images/icon-figma-rigor.svg"
                    alt=""
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e] block">
                    INSTITUTIONAL RIGOR
                  </span>
                  <p className="font-body font-medium text-[13px] leading-[20px] text-[#121d26] text-left">
                    Bespoke interventions engineered for enterprise scale.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HomeHero;
