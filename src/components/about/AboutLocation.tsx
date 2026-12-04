import React from 'react';
import { Container } from '@/components/common/Container';

/**
 * About Location Component:
 * Lodha iThink Techno Campus details with interactive Google Maps location matching exact Figma layout, typography, and icons.
 */
export const AboutLocation: React.FC = () => {
  return (
    <section className="py-[40px] bg-[#f7f9ff]">
      <Container>
        <div className="bg-white rounded-[8px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Location Narrative (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-[40px] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-[8px] mb-[8px]">
                <img
                  src="/images/icon-figma-abt-pin-teal.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[12px] h-[15px] shrink-0"
                />
                <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#306576]">
                  HEADQUARTERS &amp; REGIONAL CORRIDOR
                </span>
              </div>

              <h2 className="font-heading font-bold text-3xl sm:text-[36px] lg:text-[40px] lg:leading-[52px] tracking-[-1px] text-[#041533] mb-[12px]">
                Anchored in Thane&apos;s
                <br />
                Thriving Tech Belt
              </h2>

              <p className="font-body font-normal text-base lg:text-[18px] lg:leading-[29.25px] text-[#45464e] mb-[24px]">
                Positioned along the high-growth Ghodbunder Road commercial corridor at Lodha
                iThink Techno Campus, R&amp;G operates at the nexus of Mumbai&apos;s corporate
                financial core and Thane&apos;s dynamic enterprise technology zones.
              </p>

              <div className="space-y-[16px]">
                <div className="flex items-start gap-[10px]">
                  <img
                    src="/images/icon-figma-abt-loc-bldg.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[16.5px] h-[18.5px] shrink-0 mt-[3px]"
                  />
                  <div>
                    <h3 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                      Lodha iThink Techno Campus
                    </h3>
                    <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
                      Ghodbunder Road, Thane West, Maharashtra 400607, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-[10px]">
                  <img
                    src="/images/icon-figma-abt-loc-desk.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[18.333px] h-[18.5px] shrink-0 mt-[3px]"
                  />
                  <div>
                    <h3 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                      Direct Advisory Desk
                    </h3>
                    <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
                      +91 (022) 5894 2100 • contact@rgconsultancy.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-[10px]">
                  <img
                    src="/images/icon-figma-abt-loc-clock.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[18.333px] h-[20.333px] shrink-0 mt-[3px]"
                  />
                  <div>
                    <h3 className="font-body font-bold text-[17px] leading-[24px] text-[#041533]">
                      Executive Working Hours
                    </h3>
                    <p className="font-body font-normal text-[15px] leading-[24px] text-[#45464e]">
                      Monday – Friday: 09:30 – 18:30 IST (In-Person &amp; Hybrid Briefings)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Verification Check Items matching Figma */}
            <div className="pt-[36px] flex flex-wrap items-center gap-[14px]">
              <div className="inline-flex items-center gap-[6px]">
                <img
                  src="/images/icon-figma-abt-verify.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[14.667px] h-[14px] shrink-0"
                />
                <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#306576]">
                  Central Connectivity
                </span>
              </div>
              <span className="text-[#d8e4f1] text-[15px] leading-[24px]">•</span>
              <div className="inline-flex items-center gap-[6px]">
                <img
                  src="/images/icon-figma-abt-verify.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[14.667px] h-[14px] shrink-0"
                />
                <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#306576]">
                  Dedicated Boardroom
                </span>
              </div>
              <span className="text-[#d8e4f1] text-[15px] leading-[24px]">•</span>
              <div className="inline-flex items-center gap-[6px]">
                <img
                  src="/images/icon-figma-abt-verify.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[14.667px] h-[14px] shrink-0"
                />
                <span className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#306576]">
                  SLA Desk
                </span>
              </div>
            </div>
          </div>

          {/* Right: Actual Interactive Google Maps Location (6 cols) */}
          <div className="lg:col-span-6 relative bg-[#e4effc] min-h-[380px] lg:min-h-[623px]">
            <iframe
              title="R&G Consultancy Services - Lodha iThink Techno Campus, Thane West"
              src="https://maps.google.com/maps?q=Lodha%20iThink%20Techno%20Campus,%20Ghodbunder%20Road,%20Thane%20West,%20Maharashtra%20400607&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[380px] lg:min-h-[623px] border-0 block"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            {/* Bottom Frosted White Overlay Card matching Figma */}
            <div className="absolute bottom-[16px] inset-x-[16px] backdrop-blur-[12px] bg-white/95 p-[8px] rounded-[4px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] flex items-center justify-between gap-2">
              <div className="flex items-center gap-[8px]">
                <img
                  src="/images/icon-figma-abt-pin-gold.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[11.667px] h-[16.667px] shrink-0"
                />
                <span className="font-body font-bold text-[12px] leading-[16px] tracking-[0.72px] text-[#041533]">
                  Thane Corridor Gateway
                </span>
              </div>
              <a
                href="https://maps.google.com/?q=Lodha+iThink+Techno+Campus+Ghodbunder+Road+Thane+West"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] hover:text-[#041533] transition-colors"
              >
                Direct Highway Access
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutLocation;
