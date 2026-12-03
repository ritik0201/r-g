import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/common/Container';

const practiceList = [
  {
    iconSrc: '/images/icon-figma-it.svg',
    badge: 'ADVISORY 01',
    title: 'IT Consultancy',
    description:
      'Comprehensive technology roadmapping, enterprise cloud modernization, IT audit, and organizational cyber posture optimization.',
    linkText: 'Explore Practice',
    href: '/services#it-consultancy',
  },
  {
    iconSrc: '/images/icon-figma-hr.svg',
    badge: 'ADVISORY 02',
    title: 'HR & Staffing',
    description:
      'Strategic human capital acquisition, senior executive recruitment, specialized tech talent pools, and talent lifecycle alignment.',
    linkText: 'Explore Practice',
    href: '/services#hr-staffing',
  },
  {
    iconSrc: '/images/icon-figma-software.svg',
    badge: 'ADVISORY 03',
    title: 'Software Projects',
    description:
      'Full lifecycle custom software development, mission-critical application engineering, API architectures, and legacy migrations.',
    linkText: 'Explore Practice',
    href: '/services#software-projects',
  },
  {
    iconSrc: '/images/icon-figma-training.svg',
    badge: 'ADVISORY 04',
    title: 'Corporate IT Training',
    description:
      'Customized technical upskilling curriculums, enterprise DevSecOps workshops, executive digital literacy, and team certifications.',
    linkText: 'Explore Practice',
    href: '/services#corporate-training',
  },
];

/**
 * Enterprise Practice Areas Section:
 * Matches Figma node 3:4449 with the exact exported Figma SVG icons.
 */
export const HomePillars: React.FC = () => {
  return (
    <section
      id="services"
      className="py-[40px] lg:py-[48px] bg-white relative drop-shadow-[0_1px_2px_rgba(27,42,73,0.03)]"
    >
      <Container>
        {/* Section Label Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[24px]">
          <div className="pt-[6.5px]">
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
              CORE CAPABILITIES
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Enterprise Practice Areas
            </h2>
          </div>
          <div className="max-w-[420px]">
            <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
              Four interconnected disciplines delivering systemic capability, resilient
              infrastructure, and qualified human capital.
            </p>
          </div>
        </div>

        {/* 4-Column Practice Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {practiceList.map((practice) => (
            <div
              key={practice.title}
              className="bg-[#ecf4ff] rounded-[4px] p-[24px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] hover:drop-shadow-md flex flex-col justify-between transition-all group"
            >
              <div>
                {/* 48x48 White Icon Box with exact Figma SVG */}
                <div className="bg-white size-[48px] rounded-[2px] flex items-center justify-center mb-[16px]">
                  <img src={practice.iconSrc} alt="" aria-hidden="true" />
                </div>

                {/* Advisory Tag */}
                <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e] block mb-[6px]">
                  {practice.badge}
                </span>

                {/* Card Heading */}
                <h3 className="font-heading font-bold text-[22px] leading-[32px] text-[#041533] mb-[8px]">
                  {practice.title}
                </h3>

                {/* Body Description */}
                <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mb-[24px]">
                  {practice.description}
                </p>
              </div>

              {/* Explore Practice Link */}
              <div className="pt-[16px]">
                <Link
                  to={practice.href}
                  className="inline-flex items-center gap-[8px] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] text-[#306576] hover:text-[#041533] transition-colors"
                >
                  <span>{practice.linkText}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomePillars;
