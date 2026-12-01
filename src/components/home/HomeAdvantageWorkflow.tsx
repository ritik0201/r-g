import React from 'react';
import { ShieldCheck, UserCheck, Network, BarChart3 } from 'lucide-react';
import { Container } from '@/components/common/Container';

const advantageItems = [
  {
    icon: ShieldCheck,
    title: 'Outcome-Driven Approach',
    description:
      'Key performance indicators tied directly to operational benchmarks, avoiding billing on abstract vanity timelines.',
  },
  {
    icon: UserCheck,
    title: 'Single Point of Contact',
    description:
      'A dedicated Director-level Engagement Lead coordinates software, recruitment, and architecture workflows simultaneously.',
  },
  {
    icon: Network,
    title: 'Trusted Delivery Partners',
    description:
      'Tight syndication with vetted leaders in specialized infrastructure, executive recruitment, and technical training.',
  },
  {
    icon: BarChart3,
    title: 'Clear Success Metrics',
    description:
      'Transparent milestone deliverables with SLA guarantees, executive dashboards, and bi-weekly review gates.',
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Discover & Diagnose',
    milestone: 'MILESTONE: DISCOVERY AUDIT',
    description:
      'In-depth analysis of existing tech stacks, organizational bottlenecks, recruitment velocity, and enterprise targets across key stakeholders.',
  },
  {
    step: '02',
    title: 'Plan & Architect',
    milestone: 'MILESTONE: BLUEPRINT SIGNOFF',
    description:
      'Development of the comprehensive technical architecture, resource requisition matrices, vendor parameters, and delivery roadmaps.',
  },
  {
    step: '03',
    title: 'Deliver & Staff',
    milestone: 'MILESTONE: GO-LIVE & ONBOARD',
    description:
      'Agile execution sprints for custom software, active executive candidate placement, integration testing, and team onboarding.',
  },
  {
    step: '04',
    title: 'Support & Elevate',
    milestone: 'MILESTONE: SLA GOVERNANCE',
    description:
      'Corporate workforce training modules, continuous infrastructure monitoring, executive reviews, and iterative capability enhancement.',
  },
];

/**
 * The R&G Advantage & How We Work (Side-by-side Section):
 * Matches Figma node 3:4537 exactly:
 * - Left: Plus Jakarta Sans overline #af8c56, Merriweather Bold 40px #041533,
 *   4 white cards with #1b2a49 32x32 icon box, Plus Jakarta Sans Bold 17px title
 * - Right: 4 white step cards p-[24px] with gold serif number, Plus Jakarta Sans Bold 20px title,
 *   #e4effc milestone pill (#041533 text)
 */
export const HomeAdvantageWorkflow: React.FC = () => {
  return (
    <section id="advantage" className="py-[40px] lg:py-[48px] bg-[#f7f9ff]/60 relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-[24px] items-stretch">
          {/* LEFT COLUMN: The R&G Advantage (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:pr-[16px]">
            <div className="pb-[24px] pt-[6.5px]">
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
                OPERATING ARCHITECTURE
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[8.5px]">
                The R&amp;G Advantage
              </h2>
              <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
                We reject disconnected consulting models where technology advisors propose
                unstaffed theoretical roadmaps. Our engagement framework guarantees
                accountable ownership from strategy through daily execution.
              </p>
            </div>

            {/* 4 Advantage Cards */}
            <div className="space-y-[16px]">
              {advantageItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="bg-white p-[16px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex items-start gap-[16px]"
                  >
                    <div className="bg-[#1b2a49] text-[#e8c086] size-[32px] rounded-[2px] flex items-center justify-center shrink-0 mt-[2px]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-body font-bold text-[17px] leading-[24px] text-[#041533] mb-[4px]">
                        {item.title}
                      </h4>
                      <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: How We Work (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between lg:pl-[16px]">
            <div className="pb-[24px] pt-[6.5px]">
              <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
                STRUCTURED DELIVERY
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[8.5px]">
                How We Work
              </h2>
              <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
                Our sequential engagement methodology mitigates risk, accelerates
                deployment, and ensures complete institutional knowledge retention.
              </p>
            </div>

            {/* 4 Framework Steps */}
            <div className="space-y-[24px] lg:pl-[24px]">
              {workflowSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-white p-[24px] rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col gap-[8px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-[8px]">
                      <span
                        className="font-bold text-[18px] leading-[24px] text-[#af8c56]"
                        style={{ fontFamily: 'var(--font-serif-accent)' }}
                      >
                        {step.step}
                      </span>
                      <h4 className="font-body font-bold text-[20px] leading-[28px] text-[#041533]">
                        {step.title}
                      </h4>
                    </div>
                    <span className="bg-[#e4effc] text-[#041533] font-body font-semibold text-[11px] leading-[14px] tracking-[0.88px] uppercase px-[8px] py-[2px] rounded-[2px]">
                      {step.milestone}
                    </span>
                  </div>

                  <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HomeAdvantageWorkflow;
