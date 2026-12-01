import React from 'react';
import { Eye, CheckCircle2, Gem } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * Three Operational Principles Component for About page:
 * Absolute Transparency, Execution Discipline, Enduring Partnerships matching exact Figma design.
 */
export const AboutTenets: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#ecf4ff] border-y border-[#dee9f6]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[32px]">
          <div className="max-w-[672px]">
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] mb-[7.5px] block">
              OUR OPERATING PRINCIPLES
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Structured for High Trust and Accountability
            </h2>
          </div>
          <div className="max-w-[420px]">
            <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
              Our guiding ethos dictates every diagnostic audit, supplier negotiation,
              and executive placement we undertake.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {/* Card 01 */}
          <div className="p-[24px] bg-white rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-[16px]">
                <span
                  className="font-bold text-[32px] leading-[40px] text-[#af8c56] opacity-70"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  01
                </span>
                <div className="size-[36px] rounded-[2px] bg-[#ecf4ff] text-[#306576] flex items-center justify-center">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-[20px] leading-[28px] text-[#041533] mb-[10px]">
                Absolute Transparency
              </h3>
              <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mb-[20px]">
                We conduct unbiased vendor evaluations free from hidden commissions or
                licensing kickbacks. Our clients receive uncompromisingly candid architectural
                audits and straight-talking counsel.
              </p>
            </div>
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576] pt-[12px] border-t border-[#ecf4ff]">
              VENDOR NEUTRALITY GUARANTEE
            </span>
          </div>

          {/* Card 02 */}
          <div className="p-[24px] bg-white rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-[16px]">
                <span
                  className="font-bold text-[32px] leading-[40px] text-[#af8c56] opacity-70"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  02
                </span>
                <div className="size-[36px] rounded-[2px] bg-[#ecf4ff] text-[#306576] flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-[20px] leading-[28px] text-[#041533] mb-[10px]">
                Execution Discipline
              </h3>
              <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mb-[20px]">
                Strategy without weekly rigor is overhead. Every initiative is benchmarked
                against rigorous governance milestones, weekly sprint accountability, and
                executive sponsor health metrics.
              </p>
            </div>
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576] pt-[12px] border-t border-[#ecf4ff]">
              WEEKLY MILESTONE AUDITS
            </span>
          </div>

          {/* Card 03 */}
          <div className="p-[24px] bg-white rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between mb-[16px]">
                <span
                  className="font-bold text-[32px] leading-[40px] text-[#af8c56] opacity-70"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  03
                </span>
                <div className="size-[36px] rounded-[2px] bg-[#ecf4ff] text-[#306576] flex items-center justify-center">
                  <Gem className="w-4 h-4" />
                </div>
              </div>
              <h3 className="font-heading font-bold text-[20px] leading-[28px] text-[#041533] mb-[10px]">
                Enduring Partnerships
              </h3>
              <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mb-[20px]">
                We measure advisory efficacy in multi-year organizational maturity rather
                than rapid ticket turnaround. Over 85% of our client relationships span
                continuous growth iterations.
              </p>
            </div>
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576] pt-[12px] border-t border-[#ecf4ff]">
              LONG-TERM VALUE ALIGNMENT
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutTenets;
