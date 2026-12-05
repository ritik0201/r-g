import React, { useState } from 'react';
import { CheckCircle2, Lock, ChevronDown, Play, AlertCircle } from 'lucide-react';

const GOOGLE_SCRIPT_URL = (import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').trim();

/**
 * Advisory Inquiry Form Component for Contact page:
 * Direct routing form with corporate confidentiality NDA box,
 * live validation, Google Sheets Apps Script integration, and dispatch indicator.
 */
export const ContactInquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: 'IT Consultancy & Architecture Roadmap',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (
      !GOOGLE_SCRIPT_URL ||
      GOOGLE_SCRIPT_URL.includes('YOUR_DEPLOYMENT_ID')
    ) {
      setSubmitError(
        'Google Sheet webhook is not configured yet. Please set VITE_GOOGLE_SCRIPT_URL in your .env file.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        // Using text/plain avoids CORS preflight OPTIONS failure with Google Apps Script Web Apps
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          companyName: formData.companyName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim() ? `'+91 ${formData.phone.trim()}` : '',
          service: formData.service,
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const rawText = await response.text();
      if (rawText) {
        const result = JSON.parse(rawText) as { status?: string; message?: string };
        if (result.status === 'error') {
          throw new Error(result.message || 'Unable to record inquiry.');
        }
      }

      setIsSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your inquiry right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="bg-white rounded-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] p-[24px] sm:p-[40px]">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 pb-[8px]">
        <h2 className="font-heading font-bold text-[19px] xs:text-xl sm:text-[22px] leading-[32px] text-[#041533] whitespace-nowrap sm:whitespace-normal">
          Send an Advisory Inquiry
        </h2>
        <span className="bg-[#1b2a49] text-[#e8c086] font-body font-medium text-[11px] leading-[14px] tracking-[0.55px] uppercase px-[8px] py-[2px] rounded-[2px] shrink-0">
          DIRECT ROUTING
        </span>
      </div>
      <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] pb-[16px]">
        Inquiries route directly to senior consulting directors and practice leads at our
        Lodha iThink executive desk.
      </p>

      <div className="w-full h-px bg-[#dee9f6] mb-[24px]" />

      {isSubmitted ? (
        <div className="p-6 sm:p-8 rounded-none bg-emerald-50 border border-emerald-200 text-center space-y-3">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-2xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-lg sm:text-xl text-emerald-950">
            Inquiry Dispatched Successfully
          </h3>
          <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
            Thank you, <strong className="font-semibold">{formData.fullName}</strong>.
            Your corporate mandate has been assigned directly to our advisory desk. A
            principal consultant will contact you within one business day.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsSubmitted(false);
              setFormData({
                fullName: '',
                companyName: '',
                email: '',
                phone: '',
                service: 'IT Consultancy & Architecture Roadmap',
                message: '',
              });
            }}
            className="inline-flex items-center text-xs font-semibold text-emerald-700 underline hover:text-emerald-900 mt-2"
          >
            Submit another inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {/* Row 1: Name & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Full Name <span className="text-[#caa264]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Vikramaditya Sharma"
                className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="companyName"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="e.g. Apex Industrial Solutions Ltd."
                className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors bg-white"
              />
            </div>
          </div>

          {/* Row 2: Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Official Email Address <span className="text-[#caa264]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="v.sharma@apexind.com"
                className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors bg-white"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Phone Number
              </label>
              <div className="flex rounded-none border border-slate-200 overflow-hidden focus-within:border-primary transition-colors bg-white">
                <span className="inline-flex items-center px-3 text-xs font-semibold text-slate-600 bg-slate-100 border-r border-slate-200 select-none">
                  +91
                </span>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="98200 12345"
                  className="w-full px-3 py-2 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none bg-transparent"
                />
              </div>
            </div>
          </div>

          {/* Row 3: Service Selection */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Service Interested In
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-none border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-primary transition-colors bg-white font-medium"
              >
                <option value="IT Consultancy & Architecture Roadmap">
                  IT Consultancy &amp; Architecture Roadmap
                </option>
                <option value="Executive HR & Technical Staffing Mandates">
                  Executive HR &amp; Technical Staffing Mandates
                </option>
                <option value="Software Projects & E-Commerce Engineering">
                  Software Projects &amp; E-Commerce Engineering
                </option>
                <option value="Corporate IT Training & Workforce Upskilling">
                  Corporate IT Training &amp; Workforce Upskilling
                </option>
                <option value="Comprehensive Advisory & Turnkey Solution">
                  Comprehensive Advisory &amp; Turnkey Solution
                </option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Row 4: Detailed Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Detailed Message / Project Scope <span className="text-[#caa264]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Outline your current operational objectives, anticipated timelines, or executive staffing specifications..."
              className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-slate-900 text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:border-primary transition-colors bg-white resize-y"
            />
          </div>

          {/* Row 5: Corporate Confidentiality Box */}
          <div className="bg-[#ecf4ff] rounded-[4px] p-[12px] flex items-start gap-[12px]">
            <Lock className="w-4 h-4 text-[#306576] shrink-0 mt-0.5" />
            <p className="font-body text-[13px] leading-[20px] text-[#45464e]">
              <strong className="font-semibold text-[#041533]">
                Corporate Confidentiality:
              </strong>{' '}
              Your data is kept strictly confidential under institutional corporate NDA
              guidelines. We never share proprietary correspondence.
            </p>
          </div>

          {submitError && (
            <div
              role="alert"
              className="p-3 rounded-[4px] bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Row 6: Dispatch Action Strip matching Figma */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3.5 pt-[8px]">
            <div className="flex items-center gap-[8px] font-body font-medium text-[11px] leading-[14px] tracking-[0.55px] text-[#45464e] uppercase">
              <span className="size-[8px] rounded-[12px] bg-[#306576]" />
              <span>READY FOR DISPATCH</span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-[8px] px-[40px] py-[14px] rounded-[4px] bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-all disabled:opacity-70 cursor-pointer"
            >
              <span>{isSubmitting ? 'Routing...' : 'Send Inquiry'}</span>
              <Play className="w-2.5 h-2.5 fill-[#041533] text-[#041533]" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactInquiryForm;
