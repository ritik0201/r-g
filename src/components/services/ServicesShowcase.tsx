import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';

interface PracticeItem {
  id: string;
  imageFirst: boolean;
  image: string;
  imageAlt: string;
  overlayTag: string;
  accentBgClass: string;
  eyebrowIcon: string;
  eyebrowIconSizeClass: string;
  eyebrowLabel: string;
  title: string;
  description: string;
  bullets: { title: string; text: string }[];
  deliveryIcon: string;
  deliveryIconSizeClass: string;
  deliveryBadgeBgClass: string;
  deliveryText: React.ReactNode;
  ctaLabel: string;
}

const practices: PracticeItem[] = [
  {
    id: 'it-consultancy',
    imageFirst: true,
    image: '/images/service-it-consultancy.jpg',
    imageAlt: 'Strategic IT Consultancy & Architecture Review',
    overlayTag: 'PRACTICE 01 // ARCHITECTURE & CLOUD',
    accentBgClass: 'bg-[rgba(179,232,251,0.4)] -bottom-[12px] -right-[12px]',
    eyebrowIcon: '/images/icon-figma-svc-01.svg',
    eyebrowIconSizeClass: 'w-[19.014px] h-[14.846px]',
    eyebrowLabel: 'ENTERPRISE ADVISORY',
    title: 'Strategic IT Consultancy & Advisory',
    description:
      'Aligning core IT investment with institutional governance. We architect resilient systems, audit legacy technical debt, and establish high-assurance modernization trajectories that insulate organizations against structural risk.',
    bullets: [
      {
        title: 'Technology Roadmaps',
        text: 'Multi-year architectural blueprints mapping digital readiness to revenue expansion targets.',
      },
      {
        title: 'Product & Vendor Evaluation',
        text: 'Objective procurement audits, RFP development, and neutral technical viability assessments.',
      },
      {
        title: 'Secure System Integrations',
        text: 'Enterprise API orchestrations adhering to strict SOC2 and ISO compliance structures.',
      },
    ],
    deliveryIcon: '/images/icon-figma-svc-dm1.svg',
    deliveryIconSizeClass: 'w-[16.5px] h-[15.75px]',
    deliveryBadgeBgClass: 'bg-[#041533]',
    deliveryText: 'Led directly by Senior Advisory Practice directors and principal architects.',
    ctaLabel: 'Request a Proposal for IT Consultancy',
  },
  {
    id: 'hr-staffing',
    imageFirst: false,
    image: '/images/service-hr-staffing.jpg',
    imageAlt: 'Executive HR, Talent & Staffing',
    overlayTag: 'PRACTICE 02 // TALENT ARCHITECTURE',
    accentBgClass: 'bg-[rgba(154,206,225,0.3)] -bottom-[12px] -left-[12px]',
    eyebrowIcon: '/images/icon-figma-svc-02.svg',
    eyebrowIconSizeClass: 'w-[20.732px] h-[14.846px]',
    eyebrowLabel: 'HUMAN CAPITAL',
    title: 'Executive HR, Talent & Staffing',
    description:
      'Bridging senior capability gaps with vetted, tier-one leadership. Our human capital division delivers elite technology managers, C-suite executives, and specialized functional teams curated for cultural fit and institutional impact.',
    bullets: [
      {
        title: 'Talent Acquisition',
        text: 'Rapid scaling pipelines for high-growth tech firms requiring mid-to-senior software talent.',
      },
      {
        title: 'Executive Search',
        text: 'Confidential boardroom and VP-level mandates managed by seasoned industry specialists.',
      },
      {
        title: 'Workforce Solutions',
        text: 'Contractual augmentation and managed engineering pods for time-sensitive milestones.',
      },
    ],
    deliveryIcon: '/images/icon-figma-svc-dm2.svg',
    deliveryIconSizeClass: 'w-[16.507px] h-[15px]',
    deliveryBadgeBgClass: 'bg-[#306576]',
    deliveryText: (
      <>
        Powered in strategic partnership with{' '}
        <strong className="font-bold">Talent Corner HR Services</strong>.
      </>
    ),
    ctaLabel: 'Request a Proposal for HR & Staffing',
  },
  {
    id: 'software-projects',
    imageFirst: true,
    image: '/images/service-software.jpg',
    imageAlt: 'Software Projects & E-Commerce Engineering',
    overlayTag: 'PRACTICE 03 // SYSTEMS & COMMERCE',
    accentBgClass: 'bg-[#dee9f6] -bottom-[12px] -right-[12px]',
    eyebrowIcon: '/images/icon-figma-svc-03.svg',
    eyebrowIconSizeClass: 'w-[20.646px] h-[14.846px]',
    eyebrowLabel: 'ENGINEERING EXCELLENCE',
    title: 'Software Projects & E-Commerce Engineering',
    description:
      'Engineering robust transactional foundations capable of handling high throughput. From custom enterprise ERP extensions to mission-critical Magento implementations, our execution balances architectural purity with business velocity.',
    bullets: [
      {
        title: 'Magento Enterprise Development',
        text: 'Bespoke storefront architectures, high-load payment gateways, and headless B2B platforms.',
      },
      {
        title: 'Performance Tuning & Database Optimization',
        text: 'Latency reduction, Redis query caching, and PostgreSQL/MySQL cluster replication.',
      },
      {
        title: 'API Integrations & Microservices',
        text: 'Decoupled system topologies enabling friction-free third-party synchronization and resilience.',
      },
    ],
    deliveryIcon: '/images/icon-figma-svc-dm3.svg',
    deliveryIconSizeClass: 'w-[12px] h-[15px]',
    deliveryBadgeBgClass: 'bg-[#041533]',
    deliveryText: 'Executed with certified engineering partners and direct R&G project governance.',
    ctaLabel: 'Request a Proposal for Software Projects',
  },
  {
    id: 'corporate-training',
    imageFirst: false,
    image: '/images/service-training.jpg',
    imageAlt: 'Corporate IT Training & Workforce Upskilling',
    overlayTag: 'PRACTICE 04 // TALENT ELEVATION',
    accentBgClass: 'bg-[rgba(255,222,174,0.3)] -bottom-[12px] -left-[12px]',
    eyebrowIcon: '/images/icon-figma-svc-04.svg',
    eyebrowIconSizeClass: 'w-[20.571px] h-[14.846px]',
    eyebrowLabel: 'CAPABILITY BUILDING',
    title: 'Corporate IT Training & Workforce Upskilling',
    description:
      'Transforming corporate talent pools into high-output engineering powerhouses. Designed for corporate cohorts, our curricula emphasize hands-on architectural problem-solving rather than passive theory.',
    bullets: [
      {
        title: 'Java Enterprise Track',
        text: 'Spring Boot microservices, memory profiling, thread management, and enterprise integration patterns.',
      },
      {
        title: 'Python for Business & Data Automation',
        text: 'Scripting ETL pipelines, automating financial modeling workflows, and internal tooling APIs.',
      },
      {
        title: 'Fullstack Engineering',
        text: 'Production-ready React, Node.js, and containerized deployment standards for internal product squads.',
      },
    ],
    deliveryIcon: '/images/icon-figma-svc-dm4.svg',
    deliveryIconSizeClass: 'w-[16.5px] h-[13.5px]',
    deliveryBadgeBgClass: 'bg-[#306576]',
    deliveryText: (
      <>
        Delivered in partnership with <strong className="font-bold">Mikado Solutions</strong>.
      </>
    ),
    ctaLabel: 'Request a Proposal for IT Training',
  },
];

/**
 * 4 Practice Showcases Component for Services Page:
 * Practice 01 (IT Advisory), 02 (HR Staffing), 03 (Software Projects), 04 (Corporate Training)
 * matching exact Figma layout, typography, icons, image containers, and colors.
 */
export const ServicesShowcase: React.FC = () => {
  return (
    <div className="py-[40px] bg-[#ecf4ff]">
      <Container>
        <div className="space-y-[40px]">
          {practices.map((practice) => (
            <section
              key={practice.id}
              id={practice.id}
              className="bg-white rounded-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] p-[24px] scroll-mt-28"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-center">
                {/* Image Column */}
                <div
                  className={`lg:col-span-6 relative ${
                    practice.imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    className={`hidden sm:block absolute size-[128px] rounded-[2px] pointer-events-none ${practice.accentBgClass}`}
                  />
                  <div className="relative rounded-[4px] overflow-hidden bg-[#e4effc]">
                    <img
                      src={practice.image}
                      alt={practice.imageAlt}
                      className="w-full h-[260px] sm:h-[340px] lg:h-[417px] object-cover block"
                      loading="lazy"
                    />
                    <span className="absolute bottom-[16px] left-[16px] px-[12px] py-[6px] rounded-[2px] bg-[#041533]/95 text-white font-body font-medium text-[11px] leading-[14px] tracking-[1.1px] uppercase">
                      {practice.overlayTag}
                    </span>
                  </div>
                </div>

                {/* Content Column */}
                <div
                  className={`lg:col-span-6 flex flex-col items-start ${
                    practice.imageFirst ? 'lg:order-2 lg:pl-[16px]' : 'lg:order-1 lg:pr-[16px]'
                  }`}
                >
                  <div className="flex items-center gap-[12px] mb-[16px]">
                    <img
                      src={practice.eyebrowIcon}
                      alt=""
                      aria-hidden="true"
                      className={`${practice.eyebrowIconSizeClass} shrink-0`}
                    />
                    <span className="font-body font-bold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#45464e]">
                      {practice.eyebrowLabel}
                    </span>
                  </div>

                  <h2 className="font-heading font-normal text-2xl sm:text-[28px] sm:leading-[40px] text-[#041533] mb-[16px]">
                    {practice.title}
                  </h2>

                  <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e] mb-[24px]">
                    {practice.description}
                  </p>

                  {/* 3 Bullets */}
                  <div className="space-y-[12px] mb-[16px] w-full">
                    {practice.bullets.map((bullet) => (
                      <div key={bullet.title} className="flex items-start gap-[12px]">
                        <img
                          src="/images/icon-figma-svc-diamond.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-[7.364px] h-[10.176px] shrink-0 mt-[7px]"
                        />
                        <div>
                          <h3 className="font-body font-semibold text-[17px] leading-[24px] text-[#041533]">
                            {bullet.title}
                          </h3>
                          <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mt-[3px]">
                            {bullet.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Delivery Model Callout Box */}
                  <div className="w-full bg-[#ecf4ff] rounded-[4px] p-[16px] flex items-center gap-[12px] mb-[24px]">
                    <div
                      className={`size-[32px] rounded-[2px] shrink-0 flex items-center justify-center ${practice.deliveryBadgeBgClass}`}
                    >
                      <img
                        src={practice.deliveryIcon}
                        alt=""
                        aria-hidden="true"
                        className={`${practice.deliveryIconSizeClass} shrink-0`}
                      />
                    </div>
                    <div>
                      <span className="font-body font-bold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#45464e] block">
                        DELIVERY MODEL
                      </span>
                      <p className="font-body font-medium text-[13px] leading-[20px] text-[#041533]">
                        {practice.deliveryText}
                      </p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center bg-[#041533] hover:bg-[#1b2a49] text-white font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] px-[24px] py-[12px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors"
                  >
                    <span>{practice.ctaLabel}</span>
                    <img
                      src="/images/icon-figma-svc-arrow.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-[20px] h-[12px] shrink-0 ml-[8px]"
                    />
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default ServicesShowcase;
