import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/common/Container';

const strategicPartners = [
  {
    monogram: 'TC',
    badge: 'HUMAN RESOURCES & STAFFING',
    name: 'Talent Corner HR Services',
    description:
      "India's premier executive search franchise with an extensive national database, offering specialized executive headhunting and technical recruiting frameworks.",
    specialization: 'Specialization: C-Suite & Tech Staffing',
  },
  {
    monogram: 'SI',
    badge: 'INFRASTRUCTURE & CLOUD',
    name: 'Simplified IT Solutions',
    description:
      'Comprehensive cloud architecture consultants providing certified AWS/Azure deployments, hybrid network topologies, and 24/7 managed infrastructure.',
    specialization: 'Specialization: Hybrid Cloud Systems',
  },
  {
    monogram: 'MS',
    badge: 'ENTERPRISE TRAINING',
    name: 'Mikado Solutions',
    description:
      'Industry-aligned technical education and upskilling programs focusing on enterprise DevOps, full-stack frameworks, and automated quality engineering.',
    specialization: 'Specialization: Deep Tech Upskilling',
  },
];

/**
 * Strategic Delivery Partners Section for Home:
 * Matches Figma node 3:4639 exactly:
 * - Background: #ecf4ff, py-[40px]
 * - Centered header: #af8c56 overline, Merriweather Bold 40px #041533, #45464e subtitle
 * - 3 white cards p-[24px] rounded-[4px]:
 *   - 40x40 #e4effc monogram box with Liberation/Tinos Bold 15px #041533
 *   - Plus Jakarta Sans Bold 11px #306576 badge
 *   - Plus Jakarta Sans Bold 20px #041533 heading
 *   - Plus Jakarta Sans Regular 13px #45464e copy
 *   - Footer specialization & #af8c56 check icon
 */
export const HomePartners: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#ecf4ff]">
      <Container>
        <div className="max-w-[700px] mx-auto text-center mb-[40px] pt-[6.5px] flex flex-col items-center gap-[7.5px]">
          <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56]">
            INSTITUTIONAL ECOSYSTEM
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
            Strategic Delivery Partners
          </h2>
          <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e] text-center">
            We bring our clients privileged access to specialized domain-leading
            organizations, delivering seamless execution across every layer of the
            enterprise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {strategicPartners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-[4px] p-[24px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-[12px] mb-[12px] md:block md:mb-0">
                  <div
                    className="bg-[#e4effc] size-[40px] rounded-[2px] flex items-center justify-center shrink-0 md:mb-[16px] font-bold text-[15px] leading-[24px] text-[#041533]"
                    style={{ fontFamily: 'var(--font-serif-accent)' }}
                  >
                    {partner.monogram}
                  </div>

                  <span className="font-body font-bold text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#306576] md:block md:mb-[4px]">
                    {partner.badge}
                  </span>
                </div>

                <h3 className="font-body font-bold text-[20px] leading-[28px] text-[#041533] mb-[8px]">
                  {partner.name}
                </h3>

                <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mb-[20px]">
                  {partner.description}
                </p>
              </div>

              <div className="pt-[12px] border-t border-[#ecf4ff] flex items-center justify-between gap-2">
                <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] text-[#45464e]">
                  {partner.specialization}
                </span>
                <CheckCircle2 className="w-[16px] h-[16px] text-[#af8c56] shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomePartners;
