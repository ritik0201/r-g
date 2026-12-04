import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/common/Container';

interface RadioOptionProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

const RadioOption: React.FC<RadioOptionProps> = ({ label, selected, onSelect }) => (
  <button
    type="button"
    role="radio"
    aria-checked={selected}
    onClick={onSelect}
    className="bg-[#ecf4ff] hover:bg-[#e1edfd] text-[#121d26] rounded-[2px] p-[12px] text-[13px] leading-[20px] font-body font-medium text-left flex items-center gap-[8px] transition-colors cursor-pointer"
  >
    <span
      className={`size-[13px] shrink-0 rounded-full bg-white border flex items-center justify-center ${
        selected ? 'border-[#0075ff]' : 'border-[#767676]'
      }`}
    >
      {selected && <span className="size-[7.5px] rounded-full bg-[#0075ff]" />}
    </span>
    <span>{label}</span>
  </button>
);

/**
 * Technical Training Diagnostic Form Component:
 * Allows corporate engineering leaders to specify team size, delivery format, and track preferences
 * matching exact Figma two-pane design.
 */
export const TrainingDiagnosticForm: React.FC = () => {
  const [teamSize, setTeamSize] = useState('5 - 10 engineers');
  const [deliveryFormat, setDeliveryFormat] = useState('On-site Thane/Mumbai');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    track: 'Enterprise Java & Spring Boot Architecture',
    goals: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="diagnostic"
      className="py-[40px] lg:py-[48px] bg-[#f7f9ff] scroll-mt-24 border-t border-[#dee9f6]"
    >
      <Container>
        <div className="border border-[#dee9f6] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] bg-white rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Navy Column (5 cols) matching Figma */}
          <div className="lg:col-span-5 bg-[#041533] text-white p-6 sm:p-8 lg:p-[40px] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-[8px] px-[12px] py-[4px] bg-[#1b2a49] rounded-[2px] text-[11px] font-body font-semibold uppercase tracking-[1.1px] text-[#e8c086] mb-[16px]">
                <img
                  src="/images/icon-figma-diag-users.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[16px] h-[8px] shrink-0"
                />
                <span>CORPORATE ENQUIRIES</span>
              </div>
              <h3 className="font-heading font-bold text-2xl sm:text-[26px] leading-snug text-white mb-[12px]">
                Schedule a Technical Training Diagnostic
              </h3>
              <p className="font-body text-[#d8e4f1] text-[13px] leading-[21.13px] mb-[24px]">
                Connect with our technical practice leaders to customize module depths,
                verify syllabus topics against your repos, and reserve dedicated cohort
                schedules.
              </p>

              <div className="space-y-[16px] pt-[16px] border-t border-white/10 text-xs">
                <div className="flex items-start gap-[12px]">
                  <img
                    src="/images/icon-figma-diag-consult.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[18.333px] h-[19.5px] shrink-0 mt-0.5"
                  />
                  <div>
                    <h4 className="font-body font-bold text-[13px] text-white">
                      Direct Practice Consultation
                    </h4>
                    <p className="font-body text-[12px] text-[#8392b6] mt-0.5 leading-snug">
                      Speak directly with curriculum architects, not sales reps.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-[12px]">
                  <img
                    src="/images/icon-figma-diag-turnaround.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[15px] h-[19.5px] shrink-0 mt-0.5"
                  />
                  <div>
                    <h4 className="font-body font-bold text-[13px] text-white">1-Business-Day Turnaround</h4>
                    <p className="font-body text-[12px] text-[#8392b6] mt-0.5 leading-snug">
                      Receive a full custom proposal and syllabus outline within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-[12px]">
                  <img
                    src="/images/icon-figma-diag-campus.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[15px] h-[17px] shrink-0 mt-0.5"
                  />
                  <div>
                    <h4 className="font-body font-bold text-[13px] text-white">Campus or In-House</h4>
                    <p className="font-body text-[12px] text-[#8392b6] mt-0.5 leading-snug">
                      Lodha iThink, Thane West labs or on-premise boardroom deployment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-[28px] p-[16px] rounded-[4px] bg-[#1b2a49]/60 border border-white/10 text-[12px] leading-[18px] text-[#d8e4f1]">
              <div className="flex items-center gap-[8px] mb-1">
                <img
                  src="/images/icon-figma-diag-guarantee.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-[16.507px] h-[15px] shrink-0"
                />
                <span className="text-[10px] font-body uppercase tracking-[0.88px] text-[#e8c086] font-bold">
                  ALLIANCE GUARANTEE
                </span>
              </div>
              Technical programs co-certified by Mikado Solutions, ensuring rigorous
              industry-standard testing and compliance.
            </div>
          </div>

          {/* Right White Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:p-[40px] flex flex-col justify-center">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3 border border-emerald-200">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-bold text-xl sm:text-2xl text-primary">
                  Corporate Diagnostic Scheduled
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="font-semibold">{formData.name}</strong>. Your
                  technical upskilling diagnostic has been routed to our practice leads. We will
                  contact you within 24 hours with syllabus benchmarks and dates.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-none transition-colors"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name &amp; Corporate Title <span className="text-[#caa264]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rajesh Sharma, VP Engineering"
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary transition-colors bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Corporate Email Address <span className="text-[#caa264]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="r.sharma@enterprise.com"
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary transition-colors bg-white"
                    />
                  </div>
                </div>

                {/* Row 2: Company & Preferred Tech Track */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Company / Entity Name <span className="text-[#caa264]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Bharat Financial Technologies"
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary transition-colors bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Tech Track <span className="text-[#caa264]">*</span>
                    </label>
                    <select
                      value={formData.track}
                      onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary transition-colors bg-white font-medium"
                    >
                      <option value="Enterprise Java & Spring Boot Architecture">
                        Enterprise Java &amp; Spring Boot Architecture
                      </option>
                      <option value="Python for Enterprise & Data Automation">
                        Python for Enterprise &amp; Data Automation
                      </option>
                      <option value="Modern Fullstack Web Engineering">
                        Modern Fullstack Web Engineering
                      </option>
                      <option value="Custom Mixed Technology Cohort">
                        Custom Mixed Technology Cohort
                      </option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Approximate Team Size */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Approximate Team Size <span className="text-[#caa264]">*</span>
                  </label>
                  <div role="radiogroup" aria-label="Approximate Team Size" className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      '5 - 10 engineers',
                      '11 - 25 engineers',
                      '25 - 50 engineers',
                      '50+ (Enterprise)',
                    ].map((size) => (
                      <RadioOption
                        key={size}
                        label={size}
                        selected={teamSize === size}
                        onSelect={() => setTeamSize(size)}
                      />
                    ))}
                  </div>
                </div>

                {/* Row 4: Delivery Format */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Delivery Format <span className="text-[#caa264]">*</span>
                  </label>
                  <div role="radiogroup" aria-label="Delivery Format" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      'On-site Thane/Mumbai',
                      'Live Virtual Sessions',
                      'Hybrid Cohort',
                    ].map((format) => (
                      <RadioOption
                        key={format}
                        label={format}
                        selected={deliveryFormat === format}
                        onSelect={() => setDeliveryFormat(format)}
                      />
                    ))}
                  </div>
                </div>

                {/* Row 5: Specific Technical Goals */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Specific Technical Goals &amp; Timeline
                  </label>
                  <textarea
                    rows={3}
                    value={formData.goals}
                    onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                    placeholder="Mention specific libraries, architecture bottlenecks, target deployment dates, or custom module requirements..."
                    className="w-full px-3.5 py-2.5 rounded-none border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-primary transition-colors bg-white resize-y"
                  />
                </div>

                {/* Row 6: Submit Button */}
                <button
                  type="submit"
                  className="w-full py-[14px] rounded-[4px] bg-[#e8c086] hover:bg-[#dfb271] text-[#041533] font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit Corporate Enquiry</span>
                  <img
                    src="/images/icon-figma-diag-arrow.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[13.333px] h-[13.333px] shrink-0 ml-1"
                  />
                </button>

                {/* Subtext */}
                <p className="text-xs text-[#45464e] text-center flex items-center justify-center gap-2 pt-1">
                  <img
                    src="/images/icon-figma-diag-lock.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-[10.667px] h-[14px] shrink-0"
                  />
                  <span>All discussions and candidate rosters covered by strict mutual Non-Disclosure Agreement.</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TrainingDiagnosticForm;
