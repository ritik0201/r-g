import React from 'react';
import { Container } from '@/components/common/Container';

const partnerDetails = [
  {
    monogram: 'TC',
    name: 'Talent Corner',
    subname: 'HR Services Pvt. Ltd.',
    badge: '20+ Yrs',
    icon: '/images/icon-figma-abt-globe.svg',
    iconSizeClass: 'size-[15px]',
    domainTitle: 'Pan-India Executive Reach',
    description:
      'Specialized technology and C-Suite executive search with deep candidate pipelines across Maharashtra and primary Indian metro corridors. High-speed, high-fit leadership staffing.',
    bullets: [
      'CTO & VP Engineering Search',
      'Dedicated Enterprise Talent Pods',
      'Fast-track Tech Lead Deployment',
    ],
    domainType: 'Human Capital & Leadership',
  },
  {
    monogram: 'SI',
    name: 'Simplified IT',
    subname: 'Solutions Enterprise',
    badge: 'Cloud Tier-1',
    icon: '/images/icon-figma-abt-cloud.svg',
    iconSizeClass: 'w-[15px] h-[12px]',
    domainTitle: 'Hybrid Cloud & Resiliency',
    description:
      'Mission-critical enterprise infrastructure architectures, automated disaster recovery frameworks, and zero-downtime database and hosting environments for scale operations.',
    bullets: [
      'Zero-Downtime Migration Ops',
      'Multi-Cloud Disaster Recovery',
      'ISO 27001 Security Hardening',
    ],
    domainType: 'Cloud & Infrastructure',
  },
  {
    monogram: 'MS',
    name: 'Mikado Solutions',
    subname: 'Technical Labs',
    badge: 'Authorized Lab',
    icon: '/images/icon-figma-abt-grad.svg',
    iconSizeClass: 'w-[16.5px] h-[13.5px]',
    domainTitle: 'Corporate Skill Sandboxes',
    description:
      'Corporate training academies delivering certified practitioner instructors, realistic production-code sandboxes, and modern software engineering toolchain mastery.',
    bullets: [
      'Certified Cloud Architects Training',
      'Production Code Sandboxes',
      'Legacy-to-Modern Tech Stack Bridge',
    ],
    domainType: 'Corporate Skill Labs',
  },
];

/**
 * About Strategic Partners Component:
 * In-depth cards for Talent Corner, Simplified IT, and Mikado Solutions matching exact Figma design.
 */
export const AboutPartners: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#ecf4ff]">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[40px]">
          <div>
            <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#306576] mb-[4px] block">
              OUR ALLIANCE NETWORK
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Strategic Delivery Partners
            </h2>
          </div>
          <div className="max-w-[448px]">
            <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
              Pre-integrated capabilities with market-tested leaders, ensuring seamless
              execution without vendor friction.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {partnerDetails.map((partner) => (
            <div
              key={partner.name}
              className="p-[24px] bg-white rounded-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full"
            >
              <div>
                {/* Header Row: Monogram, Name & Subname, Top-right Badge */}
                <div className="flex items-center justify-between gap-3 pb-[16px] border-b border-[#d8e4f1] mb-[12px]">
                  <div className="flex items-center gap-[8px]">
                    <span
                      className="size-[40px] rounded-[4px] bg-[#e4effc] text-[#041533] font-bold text-[15px] leading-[24px] flex items-center justify-center shrink-0"
                      style={{ fontFamily: 'var(--font-serif-accent)' }}
                    >
                      {partner.monogram}
                    </span>
                    <div>
                      <h3 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                        {partner.name}
                      </h3>
                      <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] text-[#45464e] block">
                        {partner.subname}
                      </span>
                    </div>
                  </div>
                  <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] text-[#306576] bg-[#dee9f6] px-[8px] py-[4px] rounded-[2px] shrink-0">
                    {partner.badge}
                  </span>
                </div>

                {/* Domain Subhead with Exact Figma Icon */}
                <div className="flex items-center gap-[8px] mb-[8px]">
                  <img
                    src={partner.icon}
                    alt=""
                    aria-hidden="true"
                    className={`${partner.iconSizeClass} shrink-0`}
                  />
                  <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#041533]">
                    {partner.domainTitle}
                  </span>
                </div>

                {/* Description */}
                <p className="font-body font-normal text-[15px] leading-[24.38px] text-[#45464e] mb-[14px]">
                  {partner.description}
                </p>

                {/* 3 Bullets with Figma Gold Diamond SVG */}
                <ul className="space-y-[6px]">
                  {partner.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-[8px] font-body font-normal text-[13px] leading-[20px] text-[#45464e]"
                    >
                      <img
                        src="/images/icon-figma-abt-diamond.svg"
                        alt=""
                        aria-hidden="true"
                        className="w-[6.838px] h-[7.592px] shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Domain Pill */}
              <div className="mt-[24px] bg-[#ecf4ff] rounded-[4px] p-[8px] flex items-center justify-between gap-2">
                <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.88px] uppercase text-[#306576]">
                  ALLIANCE DOMAIN
                </span>
                <span className="font-body font-semibold text-[13px] leading-[20px] text-[#041533] text-right">
                  {partner.domainType}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutPartners;
