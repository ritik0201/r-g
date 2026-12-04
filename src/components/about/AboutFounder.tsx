import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/common/Container';
import { fadeUpVariant } from '@/lib/motion';

/**
 * About Founder & Stewardship Component:
 * Features Mr. Sanjay Makhija portrait framed with white card & gradient nameplate,
 * experience badge, executive bio, serif-italic quote card, and metric pills matching Figma.
 */
export const AboutFounder: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#f7f9ff] relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-center">
          {/* Left Column: Executive Portrait Card (5 cols) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="lg:col-span-5 relative pb-4 lg:pb-0"
          >
            <div className="bg-white p-[16px] rounded-[8px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)]">
              <div className="relative rounded-[4px] overflow-hidden bg-[#d0dbe8]">
                <img
                  src="/images/about-sanjay.jpg"
                  alt="Mr. Sanjay Makhija - Founder of R&G Consultancy Services"
                  className="w-full h-[420px] sm:h-[520px] lg:h-[559px] object-cover object-top block"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041533]/80 via-[#041533]/0 to-transparent pointer-events-none" />

                {/* Bottom Gradient Nameplate */}
                <div className="absolute bottom-[16px] inset-x-[16px] text-white">
                  <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#ffdeae] block">
                    LEADERSHIP
                  </span>
                  <h3 className="font-body font-bold text-[20px] leading-[28px] text-white">
                    Mr. Sanjay Makhija
                  </h3>
                  <span className="font-body font-medium text-[13px] leading-[20px] text-[#d8e4f1] block">
                    Founder &amp; Principal Consultant
                  </span>
                </div>
              </div>
            </div>

            {/* Experience Overlapping Badge */}
            <div className="absolute -bottom-[10px] lg:-bottom-[24px] right-2 lg:-right-[16px] bg-[#041533] text-white shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_8px_10px_-6px_rgba(0,0,0,0.1)] px-[16px] py-[12px] rounded-[4px] z-10 flex items-center gap-[12px]">
              <img
                src="/images/icon-figma-abt-exp.svg"
                alt=""
                aria-hidden="true"
                className="w-[16px] h-[20px] shrink-0"
              />
              <div>
                <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#d8e4f1] block">
                  EXPERIENCE
                </span>
                <span className="font-body font-bold text-[17px] leading-[24px] text-white block">
                  25+ Years Enterprise IT
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Leadership Narrative & Quote (7 cols) */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="lg:col-span-7 lg:pl-[24px] flex flex-col items-start mt-6 lg:mt-0"
          >
            <div className="flex items-center gap-[8px] mb-[10px]">
              <img
                src="/images/icon-figma-abt-landmark.svg"
                alt=""
                aria-hidden="true"
                className="size-[15px] shrink-0"
              />
              <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#306576]">
                FOUNDER&apos;S PERSPECTIVE &amp; COUNSEL
              </span>
            </div>

            <h2 className="font-heading font-bold text-2xl sm:text-3xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[16px]">
              Hands-on stewardship for organizations scaling through critical technology
              thresholds.
            </h2>

            <p className="font-body font-normal text-base lg:text-[18px] lg:leading-[29.25px] text-[#45464e] mb-[24px]">
              Spearheaded by Mr. Sanjay Makhija, R&amp;G Consultancy Services brings three
              decades of executive technology leadership across Mumbai, Thane, and the
              wider pan-Indian business ecosystem. Having orchestrated digital
              transformations, Core ERP overhauls, and executive staffing programs for
              tier-1 enterprises, Mr. Makhija established R&amp;G to bridge a persistent market
              failure: the chasm between macro-level enterprise advisory and street-level
              execution reality.
            </p>

            {/* Signature Quote Box matching Figma */}
            <blockquote className="relative w-full p-[24px] rounded-[8px] bg-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] mb-[24px] overflow-hidden">
              <div className="absolute bg-[#e8c086] inset-y-0 left-0 w-[6px] rounded-tl-[8px] rounded-bl-[8px]" />
              <p
                className="italic text-xl sm:text-[24px] lg:text-[28px] lg:leading-[38.5px] text-[#041533] mb-[12px]"
                style={{ fontFamily: 'var(--font-serif-accent)' }}
              >
                &ldquo;We do not sell abstract roadmaps; we partner with business owners
                to ensure every rupee invested in technology and people yields
                measurable commercial growth.&rdquo;
              </p>
              <div className="flex items-center justify-between pt-[4px]">
                <span className="font-body font-bold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#041533]">
                  MR. SANJAY MAKHIJA
                </span>
                <span className="font-body font-normal text-[13px] leading-[20px] text-[#306576]">
                  R&amp;G Consultancy Services
                </span>
              </div>
            </blockquote>

            {/* Two Advisory Metric Pills matching Figma */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] w-full">
              <div className="p-[12px] rounded-[4px] bg-[#ecf4ff]">
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576] block mb-[4px]">
                  ADVISORY CADENCE
                </span>
                <span className="font-body font-medium text-[15px] leading-[24px] text-[#041533] block">
                  Direct Founder Oversight on Every Strategic Engagement
                </span>
              </div>
              <div className="p-[12px] rounded-[4px] bg-[#ecf4ff]">
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576] block mb-[4px]">
                  GEOGRAPHIC REACH
                </span>
                <span className="font-body font-medium text-[15px] leading-[24px] text-[#041533] block">
                  Thane HQ • Mumbai Metros • Pan-India Distributed Pods
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default AboutFounder;
