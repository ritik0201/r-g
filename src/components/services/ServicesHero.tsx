import React from 'react';
import { Container } from '@/components/common/Container';

/**
 * Services Hero Component:
 * Header with "● OUR SPECIALISATIONS" badge, serif heading,
 * and numbered Jump-to-Practice navigation chips matching exact Figma design.
 */
export const ServicesHero: React.FC = () => {
  const jumpLinks = [
    { num: '01', label: 'Strategic IT Advisory', href: '#it-consultancy' },
    { num: '02', label: 'HR & Executive Staffing', href: '#hr-staffing' },
    { num: '03', label: 'Software & E-Commerce', href: '#software-projects' },
    { num: '04', label: 'Corporate IT Training', href: '#corporate-training' },
  ];

  return (
    <section className="py-[40px] lg:py-[40px] bg-[#ecf4ff] relative overflow-hidden">
      <div className="pointer-events-none absolute bg-[rgba(179,232,251,0.2)] blur-[64px] right-[-80px] rounded-[12px] size-[384px] top-[-80px]" />
      <div className="pointer-events-none absolute bg-[rgba(216,228,241,0.4)] blur-[64px] bottom-[-127.5px] h-[320px] left-[33.33%] right-[41.67%] rounded-[12px]" />
      <Container className="relative z-10">
        <div className="max-w-[768px]">
          <div className="inline-flex items-center gap-[8px] px-[12px] py-[4px] bg-[#d8e4f1] rounded-[2px] mb-[16px]">
            <span className="size-[6px] rounded-full bg-[#af8c56]" />
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#041533]">
              OUR SPECIALISATIONS
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[16px]">
            Strategic Services Tailored for Growth
          </h1>

          <p className="font-body font-normal text-[#45464e] text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[29.25px] mb-[24px]">
            We provide end-to-end consulting, talent advisory, enterprise development, and
            corporate training to help businesses scale sustainably across dynamic markets.
          </p>
        </div>

        {/* Quick Jump Navigation Pills */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-[12px] pt-[16px]">
          <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#45464e] sm:pr-[8px]">
            JUMP TO PRACTICE:
          </span>
          <div className="grid grid-cols-2 gap-[10px] sm:contents">
            {jumpLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="bg-white hover:bg-[#f7f9ff] px-[10px] sm:px-[16px] py-[10px] sm:py-[8px] rounded-[2px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-all flex items-center gap-[6px]"
              >
                <span
                  className="font-bold italic text-[14px] leading-[20px] tracking-[0.72px] text-[#af8c56] shrink-0"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  {link.num}
                </span>
                <span className="font-body font-semibold text-[11px] sm:text-[12px] leading-[15px] sm:leading-[16px] tracking-[0.4px] sm:tracking-[0.72px] text-[#041533]">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServicesHero;
