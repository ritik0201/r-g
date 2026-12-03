import React from 'react';
import { Building2, Phone, Mail, MapPin } from 'lucide-react';

/**
 * Thane Executive Office Info Component for Contact Page:
 * Address, Phone desk, routing channels, and sharp vector map preview matching exact Figma design.
 */
export const ContactOfficeInfo: React.FC = () => {
  return (
    <div className="bg-white rounded-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] p-[24px] space-y-[16px]">
      <div>
        <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
          HEADQUARTERS
        </span>
        <h3 className="font-body font-semibold text-[20px] leading-[28px] text-[#041533]">
          Thane Executive Office
        </h3>
      </div>

      <div className="space-y-[16px]">
        {/* Address */}
        <div className="flex items-start gap-[12px]">
          <div className="size-[32px] rounded-[12px] bg-[#ecf4ff] text-[#041533] flex items-center justify-center shrink-0 mt-[2px]">
            <Building2 className="w-[15px] h-[15px]" />
          </div>
          <div>
            <h4 className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#041533]">
              Physical Address
            </h4>
            <p className="font-body font-normal text-[13px] leading-[21.13px] text-[#45464e] mt-0.5">
              R&amp;G Consultancy Services
              <br />
              Suite 402, Corporate Heights / Lodha iThink Techno Campus,
              <br />
              Ghodbunder Road, Thane (West), Maharashtra — 400607, India.
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-[12px]">
          <div className="size-[32px] rounded-[12px] bg-[#ecf4ff] text-[#041533] flex items-center justify-center shrink-0 mt-[2px]">
            <Phone className="w-[14px] h-[14px]" />
          </div>
          <div>
            <h4 className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#041533]">
              Phone Advisory Desk
            </h4>
            <p className="font-body text-[13px] leading-[20px] text-[#45464e] mt-0.5 text-left">
              <a
                href="tel:+912225804100"
                className="hover:text-[#041533] transition-colors"
              >
                +91 (022) 2580 4100
              </a>{' '}
              /{' '}
              <a
                href="tel:+919820034812"
                className="hover:text-[#041533] transition-colors"
              >
                +91 98200 34812
              </a>
            </p>
            <span className="font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] text-[#45464e] block mt-0.5">
              Mon – Fri • 9:30 AM – 6:30 PM IST
            </span>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-[12px]">
          <div className="size-[32px] rounded-[12px] bg-[#ecf4ff] text-[#041533] flex items-center justify-center shrink-0 mt-[2px]">
            <Mail className="w-[15px] h-[15px]" />
          </div>
          <div>
            <h4 className="font-body font-semibold text-[12px] leading-[16px] tracking-[0.72px] text-[#041533]">
              Direct Routing Channels
            </h4>
            <div className="font-body text-[13px] leading-[20px] space-y-[4px] mt-0.5">
              <a
                href="mailto:contact@rgconsultancy.in"
                className="block text-[#306576] underline decoration-[#306576]/30 hover:text-[#041533] transition-colors"
              >
                contact@rgconsultancy.in
              </a>
              <a
                href="mailto:sanjay@rgconsultancy.in"
                className="block text-[#306576] underline decoration-[#306576]/30 hover:text-[#041533] transition-colors"
              >
                sanjay@rgconsultancy.in
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Actual Interactive Google Maps Location */}
      <div className="relative rounded-[4px] overflow-hidden border border-[#dee9f6] shadow-inner bg-[#dee9f6] h-[200px] sm:h-[220px]">
        <iframe
          title="R&G Consultancy Services - Lodha iThink Techno Campus, Thane West"
          src="https://maps.google.com/maps?q=Lodha%20iThink%20Techno%20Campus,%20Ghodbunder%20Road,%20Thane%20West,%20Maharashtra%20400607&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />

        {/* Overlay Badges */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="backdrop-blur-[4px] bg-[#041533]/85 text-white font-body font-medium text-[11px] leading-[14px] tracking-[0.88px] px-[8px] py-[4px] rounded-[2px]">
            Ghodbunder Tech Corridor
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
  );
};

export default ContactOfficeInfo;
