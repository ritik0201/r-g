import React from 'react';
import { Clock } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * Contact Hero Component:
 * Header with gold "— GET IN TOUCH" eyebrow, serif heading,
 * and distinct "SLA ASSURANCE" badge matching exact Figma specification.
 */
export const ContactHero: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#ecf4ff] border-b border-[#dee9f6]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] pb-[24px]">
          <div className="max-w-[672px]">
            <div className="flex items-center gap-[12px] pb-[8px]">
              <span className="w-[24px] h-[2px] bg-[#e8c086]" />
              <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[1.2px] uppercase text-[#af8c56]">
                GET IN TOUCH
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[12px]">
              Start a Conversation with Our Advisory Team
            </h1>
            <p className="font-body font-normal text-[#45464e] text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[30px]">
              Whether exploring a technology roadmap, talent acquisition mandate, or
              corporate training, we are here to assist.
            </p>
          </div>

          {/* SLA Assurance Card */}
          <div className="shrink-0 self-start lg:self-end">
            <div className="bg-white rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] px-[16px] py-[12px] flex items-center gap-[12px]">
              <Clock className="w-[17px] h-[17px] text-[#af8c56] shrink-0" />
              <div>
                <span className="block font-body font-semibold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e]">
                  SLA ASSURANCE
                </span>
                <span className="font-body font-bold text-[13px] leading-[20px] text-[#041533]">
                  We usually respond within one business day.
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactHero;
