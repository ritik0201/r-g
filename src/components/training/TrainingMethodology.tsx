import React from 'react';
import { SlidersHorizontal, Layers, Terminal, TrendingUp } from 'lucide-react';
import { Container } from '@/components/common/Container';

const pillars = [
  {
    num: '01',
    title: 'Pre-Assessment Audit',
    description:
      'Comprehensive coding assessments and repo audits measure current baseline capabilities and eliminate prerequisite mismatches before kickoff.',
    tag: 'Skill Delta Matrix',
    icon: SlidersHorizontal,
  },
  {
    num: '02',
    title: 'Tailored Curriculum',
    description:
      "Module structures and design patterns are customized to mirror your company's actual internal architectural conventions and governance constraints.",
    tag: 'Stack Alignment',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Real-world Sandbox',
    description:
      'Engineers implement complete production-grade modules in isolated sandbox environments with automated linting, test suites, and peer PR reviews.',
    tag: 'Production Mocks',
    icon: Terminal,
  },
  {
    num: '04',
    title: 'Post-Training Metrics',
    description:
      'Delivery concludes with post-training competency scorecards, code velocity telemetry, and executive debriefs provided to engineering leadership.',
    tag: 'Executive Reporting',
    icon: TrendingUp,
  },
];

/**
 * 4-Pillar Upskilling Methodology Component:
 * 01 Pre-Assessment Audit, 02 Tailored Curriculum, 03 Real-world Sandbox, 04 Post-Training Metrics
 * matching exact Figma specifications.
 */
export const TrainingMethodology: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#ecf4ff]">
      <Container>
        <div className="max-w-[672px] mb-[24px] pt-[6.5px]">
          <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] mb-[7.5px] block">
            THE R&amp;G APPROACH
          </span>
          <h2 className="font-heading font-normal text-2xl sm:text-3xl lg:text-[28px] lg:leading-[40px] text-[#041533] mb-[7.5px]">
            4-Pillar Upskilling Methodology
          </h2>
          <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
            We reject passive webinar-style training. Our framework is grounded in
            architectural immersion and verifiable skill outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.num}
                className="p-[24px] bg-white rounded-[2px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full"
              >
                <div>
                  <span
                    className="font-bold text-[40px] leading-[52px] tracking-[-0.6px] text-[#af8c56] opacity-70 block mb-[8px]"
                    style={{ fontFamily: 'var(--font-serif-accent)' }}
                  >
                    {pillar.num}
                  </span>
                  <h3 className="font-body font-semibold text-[20px] leading-[28px] text-[#041533] mb-[12px]">
                    {pillar.title}
                  </h3>
                  <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] mb-[20px]">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-[12px] border-t border-[#ecf4ff] flex items-center gap-[8px] font-body font-semibold text-[11px] leading-[14px] tracking-[0.88px] text-[#306576]">
                  <Icon className="w-[14px] h-[14px] text-[#306576]" />
                  <span>{pillar.tag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default TrainingMethodology;
