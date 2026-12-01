import React from 'react';
import { Clock, Download } from 'lucide-react';
import { Container } from '@/components/common/Container';

const tracks = [
  {
    id: 'TRACK 01',
    badgeText: 'TRACK 01',
    isHighDemand: false,
    duration: '6 to 8 Weeks',
    title: 'Enterprise Java & Spring Boot Architecture',
    description:
      'Deep-tier architecture program engineered to migrate legacy backends into cloud-native microservices with bulletproof resiliency.',
    deliveryMode: 'Hybrid / Thane On-site',
    targetEngineers: 'Backend Devs & Integrators',
    modules: [
      'Java Concurrency, Garbage Collection & Memory Optimisation',
      'Spring Boot 3.x, Spring Cloud & Distributed Tracing',
      'Microservice Security (OAuth2 / OIDC & Zero-Trust APIs)',
      'Resilience4j Circuit Breakers & Kafka Event Streams',
    ],
  },
  {
    id: 'TRACK 02',
    badgeText: 'TRACK 02 • HIGH DEMAND',
    isHighDemand: true,
    duration: '4 to 6 Weeks',
    title: 'Python for Enterprise & Data Automation',
    description:
      'Transform repetitive departmental workloads, automated test harnesses, and big-data pipelines into scalable software systems.',
    deliveryMode: 'Live Online / On-site',
    targetEngineers: 'QA Automation & Analysts',
    modules: [
      'Async API Construction with FastAPI & Pydantic V2',
      'NumPy, Pandas & Polars High-Velocity Data Pipelines',
      'Enterprise Task Scheduling (Celery, Redis & Airflow)',
      'SQLAlchemy 2.0 ORM & Database Migration Strategies',
    ],
  },
  {
    id: 'TRACK 03',
    badgeText: 'TRACK 03',
    isHighDemand: false,
    duration: '8 to 12 Weeks',
    title: 'Modern Fullstack Web Engineering',
    description:
      'Comprehensive full-lifecycle engineering for product squads building high-concurrency client-facing digital platforms.',
    deliveryMode: 'Corporate Cohorts / Hybrid',
    targetEngineers: 'Fullstack & Frontend Squads',
    modules: [
      'TypeScript Strict-Mode & Next-Gen ECMAScript Standard',
      'React 18+ Architecture, Server Components & State Trees',
      'Node.js Microservices, NestJS & GraphQL Federation',
      'Automated Playwright E2E & Dockerized CI/CD Delivery',
    ],
  },
];

/**
 * 3 Corporate Engineering Tracks Component:
 * Enterprise Java & Spring Boot, Python for Enterprise, Modern Fullstack Web Engineering
 * matching exact Figma specifications.
 */
export const TrainingTracks: React.FC = () => {
  return (
    <section className="py-[40px] lg:py-[48px] bg-white relative">
      <Container>
        {/* Header matching Figma 3:2964 */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[24px] mb-[24px]">
          <div className="pt-[6.5px]">
            <span className="font-body font-semibold text-[11px] leading-[14px] tracking-[1.1px] uppercase text-[#af8c56] block mb-[7.5px]">
              FLAGSHIP CURRICULA
            </span>
            <h2 className="font-heading font-normal text-2xl sm:text-3xl lg:text-[28px] lg:leading-[40px] text-[#041533]">
              Core Corporate Engineering Tracks
            </h2>
          </div>
          <div className="max-w-[448px]">
            <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e]">
              Structured technical immersions designed for immediate deployment value.
              Cohorts are limited to corporate sponsorships to preserve rigor.
            </p>
          </div>
        </div>

        {/* 3 Tracks Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px]">
          {tracks.map((track) => (
            <div
              key={track.id}
              className="p-[24px] bg-white border border-[#dee9f6]/60 rounded-[2px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] flex flex-col justify-between h-full"
            >
              <div>
                {/* Top Badge & Duration */}
                <div className="flex items-center justify-between pb-[8px] mb-[8px]">
                  <span
                    className={`font-body font-semibold text-[11px] leading-[14px] tracking-[0.88px] uppercase px-[10px] py-[4px] rounded-[2px] ${
                      track.isHighDemand
                        ? 'bg-[#b3e8fb] text-[#34697a]'
                        : 'bg-[#e4effc] text-[#45464e]'
                    }`}
                  >
                    {track.badgeText}
                  </span>
                  <span className="font-body font-bold text-[12px] leading-[16px] tracking-[0.72px] text-[#306576] flex items-center gap-[4px]">
                    <Clock className="w-[13px] h-[13px] text-[#306576]" />
                    {track.duration}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-[20px] lg:text-[22px] leading-[32px] text-[#041533] mb-[8px] pt-[4px]">
                  {track.title}
                </h3>
                <p className="font-body font-normal text-[13px] leading-[20px] text-[#45464e] pb-[12px]">
                  {track.description}
                </p>

                {/* Delivery Mode & Target Engineers Box */}
                <div className="bg-[#ecf4ff] rounded-[2px] p-[8px] space-y-[8px] mb-[16px]">
                  <div className="flex items-center justify-between text-[13px] leading-[20px]">
                    <span className="font-body font-medium text-[#45464e]">
                      Delivery Mode:
                    </span>
                    <span className="font-body font-semibold text-[#041533]">
                      {track.deliveryMode}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[13px] leading-[20px]">
                    <span className="font-body font-medium text-[#45464e]">
                      Target Engineers:
                    </span>
                    <span className="font-body font-semibold text-[#041533]">
                      {track.targetEngineers}
                    </span>
                  </div>
                </div>

                {/* Core Learning Modules */}
                <h4 className="font-body font-bold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#041533] mb-[8px]">
                  CORE LEARNING MODULES
                </h4>
                <ul className="space-y-[8px] text-[13px] leading-[20px] text-[#121d26] font-body mb-[24px]">
                  {track.modules.map((mod, idx) => (
                    <li key={idx} className="flex items-start gap-[8px]">
                      <span className="text-[#af8c56] text-xs font-bold shrink-0 mt-0.5">
                        ✦
                      </span>
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="space-y-[8px] pt-[16px] border-t border-[#ecf4ff]">
                <a
                  href="#diagnostic"
                  className="w-full py-[12px] rounded-[2px] bg-[#041533] hover:bg-[#1b2a49] text-white font-body font-bold text-[14px] leading-[20px] tracking-[0.56px] text-center block drop-shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-colors"
                >
                  Enquire for Team
                </a>
                <button
                  type="button"
                  onClick={() => alert(`Downloading ${track.title} Syllabus (PDF)...`)}
                  className="w-full py-[10px] rounded-[2px] bg-[#ecf4ff] hover:bg-[#e4effc] text-[#041533] font-body font-semibold text-[14px] leading-[20px] tracking-[0.56px] flex items-center justify-center gap-[6px] transition-colors cursor-pointer"
                >
                  <Download className="w-[12px] h-[12px]" />
                  <span>Download Syllabus (PDF)</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default TrainingTracks;
