import React from 'react';
import { Container } from '@/components/common/Container';

const rgDirectItems = [
  {
    icon: '/images/icon-figma-abt-arch1.svg',
    iconSizeClass: 'w-[9.167px] h-[17px]',
    title: 'Strategic IT Advisory',
    description:
      'Technology roadmap creation, IT health scoring, and capex-to-growth rationalization.',
  },
  {
    icon: '/images/icon-figma-abt-arch2.svg',
    iconSizeClass: 'w-[16.667px] h-[17px]',
    title: 'IT Architecture & Vendor Selection',
    description:
      'Rigorous RFP design, contract protection benchmarks, and supplier performance audits.',
  },
  {
    icon: '/images/icon-figma-abt-arch3.svg',
    iconSizeClass: 'w-[20px] h-[21.167px]',
    title: 'Client Program Leadership',
    description:
      'Independent steerco chairs, risk mitigation, and executive reporting to promoters.',
  },
  {
    icon: '/images/icon-figma-abt-arch4.svg',
    iconSizeClass: 'w-[15px] h-[17px]',
    title: 'Success Metrics & Commercial Audits',
    description:
      'Verifiable ROI tracking across software adoption, headcount efficiency, and uptime.',
  },
];

const ecosystemItems = [
  {
    icon: '/images/icon-figma-abt-exec1.svg',
    iconSizeClass: 'w-[16.667px] h-[18.667px]',
    title: 'Executive Search & IT Talent Acquisition',
    description:
      'High-caliber technical leaders, software squads, and permanent executive staffing.',
  },
  {
    icon: '/images/icon-figma-abt-exec2.svg',
    iconSizeClass: 'w-[18.333px] h-[15.333px]',
    title: 'Hybrid Cloud & Infrastructure Engineering',
    description:
      'Disaster recovery automation, multi-cloud migration, and high-availability operations.',
  },
  {
    icon: '/images/icon-figma-abt-exec3.svg',
    iconSizeClass: 'w-[16.667px] h-[15.333px]',
    title: 'Enterprise Software & Full-Stack Build',
    description:
      'Modern microservices architecture, CRM/ERP integration, and secure API gateways.',
  },
  {
    icon: '/images/icon-figma-abt-exec4.svg',
    iconSizeClass: 'w-[15px] h-[18.667px]',
    title: 'Corporate Upskilling & Sandbox Labs',
    description:
      'Custom workforce upskilling, cloud certifications, and team performance engineering.',
  },
];

/**
 * Operational Model Component for About page:
 * Dual architecture comparing "Led Directly by R&G" and "Vetted Ecosystem Partners"
 * matching exact Figma layout, typography, colors, and SVG icons.
 */
export const AboutArchitecture: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#f7f9ff] relative">
      <Container>
        <div className="max-w-[672px] mx-auto text-center mb-[24px]">
          <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#306576] mb-[4px] block">
            OPERATIONAL MODEL
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[8px]">
            Our Integrated Delivery Architecture
          </h2>
          <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
            A clear demarcation between high-level governance led by R&amp;G and specialized
            technical execution delivered through our vetted partner network.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px]">
          {/* Left Card: Led Directly by R&G (Navy Card) */}
          <div className="rounded-[8px] bg-[#041533] text-white p-6 sm:p-[40px] shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[8px]">
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.55px] uppercase px-[12px] py-[4px] rounded-[4px] bg-[#1b2a49] text-[#e8c086] inline-flex items-center gap-[8px]">
                  <span className="size-[8px] rounded-[12px] bg-[#e8c086]" />
                  <span>PRINCIPAL PRACTICE</span>
                </span>
                <span className="font-body font-normal text-[13px] leading-[20px] text-[#d8e4f1]">
                  Core Stewardship
                </span>
              </div>
              <h3
                className="font-normal text-[28px] leading-[40px] text-white mt-[8px] mb-[8px]"
                style={{ fontFamily: 'var(--font-serif-accent)' }}
              >
                Led Directly by R&amp;G
              </h3>
              <p className="font-body font-normal text-[15px] leading-[24px] text-[#d8e4f1] mb-[16px]">
                High-touch, conflict-free governance led exclusively by Mr. Sanjay
                Makhija and senior advisory principals. We sit on your side of the table.
              </p>

              <div className="space-y-[16px]">
                {rgDirectItems.map((item) => (
                  <div
                    key={item.title}
                    className="p-[12px] rounded-[4px] bg-[#1b2a49]/60 flex items-start gap-[10px]"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className={`${item.iconSizeClass} shrink-0 mt-[3px]`}
                    />
                    <div>
                      <h4 className="font-body font-bold text-[17px] leading-[24px] text-white">
                        {item.title}
                      </h4>
                      <p className="font-body font-normal text-[13px] leading-[20px] text-[#d8e4f1] mt-[2px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-[32px] font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] text-[#e8c086]">
              Single point of client accountability
            </div>
          </div>

          {/* Right Card: Vetted Ecosystem Partners (White Card) */}
          <div className="rounded-[8px] bg-white p-6 sm:p-[40px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-[8px]">
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.55px] uppercase px-[12px] py-[4px] rounded-[4px] bg-[#e4effc] text-[#306576] inline-flex items-center gap-[8px]">
                  <span className="size-[8px] rounded-[12px] bg-[#306576]" />
                  <span>EXECUTION ALLIANCE</span>
                </span>
                <span className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
                  Scalable Delivery Pods
                </span>
              </div>
              <h3
                className="font-normal text-[28px] leading-[40px] text-[#041533] mt-[8px] mb-[8px]"
                style={{ fontFamily: 'var(--font-serif-accent)' }}
              >
                Vetted Ecosystem Partners
              </h3>
              <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e] mb-[16px]">
                Rapid deployment of specialized implementation units mobilized through deeply
                vetted, decades-established strategic partners.
              </p>

              <div className="space-y-[16px]">
                {ecosystemItems.map((item) => (
                  <div
                    key={item.title}
                    className="p-[12px] rounded-[4px] bg-[#e4effc] flex items-start gap-[10px]"
                  >
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      className={`${item.iconSizeClass} shrink-0 mt-[3px]`}
                    />
                    <div>
                      <h4 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                        {item.title}
                      </h4>
                      <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[2px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-[32px] font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] text-[#306576]">
              Guaranteed by R&amp;G Governance Protocols
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutArchitecture;
