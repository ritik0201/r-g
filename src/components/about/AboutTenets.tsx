import React from 'react';
import { Container } from '@/components/common/Container';

const tenets = [
  {
    num: '01',
    icon: '/images/icon-figma-abt-eye.svg',
    iconSizeClass: 'w-[18.333px] h-[12.5px]',
    title: 'Absolute Transparency',
    description:
      'We conduct unbiased vendor evaluations free from hidden commissions or licensing kickbacks. Our clients receive uncompromisingly candid architectural audits and straight-talking counsel.',
    footer: 'VENDOR NEUTRALITY GUARANTEE',
  },
  {
    num: '02',
    icon: '/images/icon-figma-abt-check.svg',
    iconSizeClass: 'size-[16.667px]',
    title: 'Execution Discipline',
    description:
      'Strategy without weekly rigor is overhead. Every initiative is benchmarked against rigorous governance milestones, weekly sprint accountability, and executive sponsor health metrics.',
    footer: 'WEEKLY MILESTONE AUDITS',
  },
  {
    num: '03',
    icon: '/images/icon-figma-abt-handshake.svg',
    iconSizeClass: 'w-[18.342px] h-[16.667px]',
    title: 'Enduring Partnerships',
    description:
      'We measure advisory efficacy in multi-year organizational maturity rather than rapid ticket turnaround. Over 85% of our client relationships span continuous growth iterations.',
    footer: 'LONG-TERM VALUE ALIGNMENT',
  },
];

/**
 * Three Operational Principles Component for About page:
 * Absolute Transparency, Execution Discipline, Enduring Partnerships matching exact Figma design.
 */
export const AboutTenets: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#ecf4ff]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[40px]">
          <div className="max-w-[672px]">
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#306576] mb-[4px] block">
              OUR OPERATING PRINCIPLES
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Structured for High Trust and Accountability
            </h2>
          </div>
          <div className="max-w-[448px]">
            <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
              Our guiding ethos dictates every diagnostic audit, supplier negotiation,
              and executive placement we undertake.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {tenets.map((tenet) => (
            <div
              key={tenet.num}
              className="p-[24px] bg-white rounded-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-bold text-[56px] leading-[56px] tracking-[-1.12px] text-[#d0dbe8]"
                    style={{ fontFamily: 'var(--font-serif-accent)' }}
                  >
                    {tenet.num}
                  </span>
                  <div className="size-[40px] rounded-[12px] bg-[#e4effc] flex items-center justify-center shrink-0">
                    <img
                      src={tenet.icon}
                      alt=""
                      aria-hidden="true"
                      className={`${tenet.iconSizeClass} shrink-0`}
                    />
                  </div>
                </div>
                <h3
                  className="font-bold text-[22px] leading-[32px] text-[#041533] mt-[16px] mb-[6px]"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  {tenet.title}
                </h3>
                <p className="font-body font-normal text-[15px] leading-[24.38px] text-[#45464e]">
                  {tenet.description}
                </p>
              </div>
              <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#306576] pt-[24px] block">
                {tenet.footer}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutTenets;
