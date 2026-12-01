import React from 'react';
import { Star } from 'lucide-react';
import { Container } from '@/components/common/Container';

const testimonialsList = [
  {
    quote:
      "“R&G fundamentally altered how we executed our core ERP migration. Rather than handing us an ivory-tower document, Sanjay's team placed the exact technical leads we needed and held weekly governance reviews. Our downtime was reduced to zero during cutover.”",
    author: 'Rajesh Varma',
    role: 'Chief Operating Officer, Varma Logistics Group (Thane)',
    avatar: '/images/avatar-rajesh.jpg',
  },
  {
    quote:
      '“Finding qualified full-stack architects with domain knowledge in manufacturing was stalling our factory automation project. Through their partnership with Talent Corner and Mikado, R&G built and upskilled a 14-person engineering wing in under eight weeks.”',
    author: 'Ananya Deshmukh',
    role: 'VP Technology, Apex Industrial Technologies (Navi Mumbai)',
    avatar: '/images/avatar-ananya.jpg',
  },
];

/**
 * Verified Client Perspectives Section for Home:
 * Matches Figma node 3:4693 exactly:
 * - Overline: Plus Jakarta Sans SemiBold 11px #af8c56
 * - Heading: Merriweather Bold 40px tracking-[-1px] #041533
 * - Cards: White rounded-[4px] drop-shadow, 5 gold stars (#af8c56),
 *   italic serif quote 18px leading-[29.25px] #121d26,
 *   full-bleed bottom footer bg-[#ecf4ff]/50 p-[16px] with 48px rounded-[12px] avatar
 */
export const HomeTestimonials: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-[#f7f9ff]/60">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[24px]">
          <div className="pt-[6.5px]">
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
              INSTITUTIONAL VALIDATION
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533]">
              Verified Client Perspectives
            </h2>
          </div>
          <div className="max-w-[380px]">
            <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
              Direct accounts from executive directors and technology leadership across
              the Mumbai Metropolitan Region.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
          {testimonialsList.map((item) => (
            <div
              key={item.author}
              className="bg-white rounded-[4px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] overflow-hidden flex flex-col justify-between"
            >
              {/* Top Quote Block */}
              <div className="p-[28px] sm:p-[40px] pb-[24px]">
                <div className="flex items-center gap-[4px] mb-[15px] text-[#af8c56]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#af8c56] text-[#af8c56]" />
                  ))}
                </div>

                <blockquote
                  className="italic text-[16px] sm:text-[18px] leading-[29.25px] text-[#121d26] text-left"
                  style={{ fontFamily: 'var(--font-serif-accent)' }}
                >
                  {item.quote}
                </blockquote>
              </div>

              {/* Full-bleed Soft Blue Attribution Footer */}
              <div className="bg-[#ecf4ff]/50 px-[28px] sm:px-[40px] py-[16px] flex items-center gap-[16px]">
                <div className="bg-[#e4effc] size-[48px] rounded-[12px] overflow-hidden shrink-0">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                    {item.author}
                  </h4>
                  <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] text-left">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HomeTestimonials;
