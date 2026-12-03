import React from 'react';
import { Award } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * Training Hero Component:
 * Header with accredited delivery framework card and 4 Figma custom icon pills (#041533).
 */
export const TrainingHero: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-white border-b border-[#dee9f6]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] pb-[24px]">
          <div className="max-w-[768px] flex flex-col gap-[15.5px]">
            <div className="inline-flex items-center gap-[8px] px-[12px] py-[4px] bg-[#e4effc] rounded-[2px] self-start">
              <span className="size-[6px] rounded-full bg-[#af8c56]" />
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#041533]">
                CORPORATE UPSKILLING
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Enterprise Technical Training Programs
            </h1>
            <p className="font-body font-normal text-[#45464e] text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[30px]">
              Customized technical learning tracks designed to elevate engineering
              productivity, code quality, and architecture standards for corporate teams.
            </p>
          </div>

          {/* Accredited Delivery Framework Card */}
          <div className="bg-[#ecf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] p-[16px] rounded-[2px] lg:max-w-[320px] shrink-0">
            <div className="flex items-center gap-[8px] text-[#041533] font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] mb-[8px]">
              <Award className="w-4 h-4 text-[#af8c56] shrink-0" />
              <span>Accredited Delivery Framework</span>
            </div>
            <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
              Delivered in strategic alliance with certified specialized training partners
              across MMR.
            </p>
          </div>
        </div>

        {/* 4 Key Highlights Strip with exact Figma #041533 SVG Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] pt-[24px]">
          <div className="p-[16px] rounded-[2px] bg-[#ecf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-start gap-[16px]">
            <div className="size-[40px] rounded-[2px] bg-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0">
              <img src="/images/icon-figma-onsite.svg" alt="" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] text-[#041533]">
                On-site MMR / Live
              </h3>
              <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[2px]">
                Lodha iThink, Thane campus or your corporate premises.
              </p>
            </div>
          </div>

          <div className="p-[16px] rounded-[2px] bg-[#ecf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-start gap-[16px]">
            <div className="size-[40px] rounded-[2px] bg-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0">
              <img src="/images/icon-figma-project.svg" alt="" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] text-[#041533]">
                Project-Based
              </h3>
              <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[2px]">
                80% laboratory time on enterprise architecture patterns.
              </p>
            </div>
          </div>

          <div className="p-[16px] rounded-[2px] bg-[#ecf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-start gap-[16px]">
            <div className="size-[40px] rounded-[2px] bg-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0">
              <img src="/images/icon-figma-mentors.svg" alt="" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] text-[#041533]">
                Accredited Mentors
              </h3>
              <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[2px]">
                Instructors with 12+ years tier-1 enterprise delivery.
              </p>
            </div>
          </div>

          <div className="p-[16px] rounded-[2px] bg-[#ecf4ff] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-start gap-[16px]">
            <div className="size-[40px] rounded-[2px] bg-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0">
              <img src="/images/icon-figma-custom.svg" alt="" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] text-[#041533]">
                Tech Stack Custom
              </h3>
              <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[2px]">
                Mapped directly to your internal repositories and CI/CD.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TrainingHero;
