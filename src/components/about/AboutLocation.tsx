import React from 'react';
import { Building2, Phone, Clock, MapPin, Check } from 'lucide-react';
import { Container } from '@/components/common/Container';

/**
 * About Location Component:
 * Lodha iThink Techno Campus details with interactive map representation matching exact Figma design.
 */
export const AboutLocation: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#f8fafc]/50 border-t border-slate-200/80">
      <Container>
        <div className="bg-white rounded-none border border-slate-200 shadow-md p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Location Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span className="eyebrow text-xs font-bold text-accent tracking-widest uppercase font-mono">
                    HEADQUARTERS &amp; REGIONAL CORRIDOR
                  </span>
                </div>
                <h2 className="heading-section text-primary text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                  Anchored in Thane&apos;s Thriving Tech Belt
                </h2>
              </div>
              <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed">
                Positioned along the high-growth Ghodbunder Road commercial corridor at Lodha
                iThink Techno Campus, R&amp;G operates at the nexus of Mumbai&apos;s corporate
                financial core and Thane&apos;s dynamic enterprise technology zones.
              </p>

              <div className="space-y-4 pt-1">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-none bg-sky-50 border border-sky-200 text-accent flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-primary">
                      Lodha iThink Techno Campus
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                      Ghodbunder Road, Thane West, Maharashtra 400607, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-none bg-sky-50 border border-sky-200 text-accent flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-primary">
                      Direct Advisory Desk
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      +91 (022) 5894 2100 • contact@rgconsultancy.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-none bg-sky-50 border border-sky-200 text-accent flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs sm:text-sm text-primary">
                      Executive Working Hours
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Monday - Friday: 09:30 - 18:30 IST (In-Person &amp; Hybrid Briefings)
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Verification Check Pills */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Central Connectivity</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent" />
                  <span>Dedicated Boardroom</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-accent" />
                  <span>SLA Desk</span>
                </div>
              </div>
            </div>

            {/* Right: Actual Interactive Google Maps Location */}
            <div className="lg:col-span-6">
              <div className="relative rounded-[4px] overflow-hidden border border-[#dee9f6] shadow-md bg-[#dee9f6] aspect-[16/11]">
                <iframe
                  title="R&G Consultancy Services - Lodha iThink Techno Campus, Thane West"
                  src="https://maps.google.com/maps?q=Lodha%20iThink%20Techno%20Campus,%20Ghodbunder%20Road,%20Thane%20West,%20Maharashtra%20400607&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />

                {/* Overlays at the bottom of the map matching Figma */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="backdrop-blur-[4px] bg-[#041533]/85 text-white font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] px-[8px] py-[4px] rounded-[2px]">
                    Thane Corridor Gateway
                  </span>
                  <a
                    href="https://maps.google.com/?q=Lodha+iThink+Techno+Campus+Ghodbunder+Road+Thane+West"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pointer-events-auto bg-white hover:bg-[#f7f9ff] text-[#041533] font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] px-[12px] py-[6px] rounded-[2px] shadow-sm inline-flex items-center gap-[6px] transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-[#af8c56]" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutLocation;
