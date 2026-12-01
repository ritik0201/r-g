import React from 'react';
import { Quote } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * Leadership Quote Banner for Home:
 * Matches Figma node 3:4522 / 3:4523:
 * - #dee9f6 full-bleed background, py-[40px]
 * - Centered quote icon pill (48x36)
 * - Bold italic serif quotation (40px, line-height 55px, tracking -1px, #041533)
 * - Attribution flanked by 32px #af8c56 dividers
 */
export const HomeProprietor: React.FC = () => {
  return (
    <section id="about" className="py-[24px] bg-white">
      <div className="bg-[#dee9f6] py-[40px] lg:py-[48px] w-full">
        <Container className="max-w-[1000px]">
          <div className="flex flex-col items-center gap-[16px] text-center">
            {/* White Quote Mark Container */}
            <div className="w-[48px] h-[36px] rounded-[4px] bg-white shadow-xs flex items-center justify-center text-[#af8c56]">
              <Quote className="w-5 h-5 fill-[#af8c56]" />
            </div>

            {/* Master Leadership Quote */}
            <blockquote
              className="font-bold italic text-2xl sm:text-3xl lg:text-[40px] leading-snug lg:leading-[55px] tracking-[-1px] text-[#041533] text-center"
              style={{ fontFamily: 'var(--font-serif-accent)' }}
            >
              &ldquo;Sustainable enterprise growth requires synchronization: technology
              without skilled hands stalls, and talent without architectural vision
              drifts.&rdquo;
            </blockquote>

            {/* Attribution with #af8c56 horizontal dividers — inner block left-aligned matching Figma 3:4529 */}
            <div className="flex items-center justify-center gap-[12px] w-full">
              <span className="w-[32px] h-px bg-[#af8c56] shrink-0 hidden sm:block" />
              <div className="flex flex-col items-start text-left">
                <span className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                  Mr. Sanjay Makhija
                </span>
                <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.55px] uppercase text-[#45464e]">
                  FOUNDER &amp; MANAGING DIRECTOR • R&amp;G CONSULTANCY SERVICES
                </span>
              </div>
              <span className="w-[32px] h-px bg-[#af8c56] shrink-0 hidden sm:block" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default HomeProprietor;
