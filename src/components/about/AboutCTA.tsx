import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Layers } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * About CTA Component:
 * Engage R&G Advisory consultation prompt matching exact Figma design:
 * - "❖ EXECUTIVE CONSULTATION" gold eyebrow
 * - "Engage R&G Advisory" heading
 * - Exact narrative copy
 * - "Schedule with Sanjay Makhija 📅" gold button
 * - "Review Practice Areas →" deep navy button
 */
export const AboutCTA: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#1b2a49] text-white relative overflow-hidden">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Left: Heading and Narrative */}
          <div className="max-w-[720px]">
            <div className="flex items-center gap-[8px] mb-[8px]">
              <Layers className="w-3.5 h-3.5 text-[#e8c086]" />
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#e8c086]">
                EXECUTIVE CONSULTATION
              </span>
            </div>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-white mb-[10px]">
              Engage R&amp;G Advisory
            </h2>
            <p className="font-body text-[#8392b6] text-[15px] leading-[24.38px]">
              Schedule an introduction directly with Mr. Sanjay Makhija to examine your
              enterprise roadmap, vendor posture, or tech leadership requisitions.
            </p>
          </div>

          {/* Right: Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-[16px] shrink-0">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-[8px] bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[16px] rounded-[2px] transition-all shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] whitespace-nowrap"
            >
              <span>Schedule with Sanjay Makhija</span>
              <Calendar className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-[8px] bg-[#041533]/60 hover:bg-[#041533] text-white font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[16px] rounded-[2px] transition-all whitespace-nowrap"
            >
              <span>Review Practice Areas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutCTA;
