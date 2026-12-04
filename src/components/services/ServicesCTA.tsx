import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';

/**
 * Combined Advisory Package CTA Component for Services:
 * Dark Navy card with gold button matching exact Figma design.
 */
export const ServicesCTA: React.FC = () => {
  return (
    <section className="pb-[40px] bg-[#ecf4ff]">
      <Container>
        <div className="bg-[#1b2a49] text-white rounded-[8px] p-8 sm:p-10 lg:p-[48px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
          <div className="pointer-events-none absolute bg-[rgba(48,101,118,0.2)] blur-[64px] right-0 rounded-[12px] size-[384px] top-0" />
          <div className="max-w-[672px] relative z-10">
            <div className="flex items-center gap-[8px] text-[#e8c086] font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase mb-[10.9px]">
              <img
                src="/images/icon-figma-svc-cta.svg"
                alt=""
                aria-hidden="true"
                className="w-[20px] h-[19.167px] shrink-0"
              />
              <span>UNIFIED CLIENT ENGAGEMENT</span>
            </div>
            <h3 className="font-heading font-bold text-xl sm:text-[22px] leading-[32px] text-white mb-[10px]">
              Need a combined advisory package?
            </h3>
            <p className="font-body font-normal text-[15px] leading-[24.38px] text-[#d8e4f1]">
              Contact our Thane office for a unified roadmap spanning technology,
              leadership recruitment, and team skill reinforcement. We consolidate multiple
              vendor streams into one accountable governance partner.
            </p>
          </div>

          <div className="shrink-0 relative z-10">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[32px] py-[16px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-all w-full sm:w-auto"
            >
              Schedule Strategic Review
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ServicesCTA;
