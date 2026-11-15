import { ArrowDown, ArrowUpRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SkyVideoBackground } from '../media/SkyVideoBackground';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreWork: () => void;
}

export function Hero({ onOpenBooking, onExploreWork }: HeroProps) {
  const techPills = [
    'Next.js / React',
    'High-Conversion Landing Pages',
    'MVP Frontend Architecture',
    'Performance Optimization'
  ];

  return (
    <section id="hero" className="pt-22 sm:pt-24 md:pt-28 pb-10 px-3 sm:px-4 md:px-8 max-w-[1400px] mx-auto w-full">
      {/* Cinematic Open Sky Hero Container */}
      <div className="relative isolate min-h-[82svh] sm:min-h-[88svh] md:min-h-[92svh] rounded-[28px] sm:rounded-[36px] md:rounded-[56px] overflow-hidden bg-[#244C73] text-white flex flex-col justify-between p-5 sm:p-10 md:p-16 shadow-[0_24px_70px_rgba(23,42,61,0.22)]">
        {/* Sky video background with graceful fallback */}
        <SkyVideoBackground overlayClassName="bg-[rgba(15,39,66,0.38)]" />

        {/* Top spacer for floating nav */}
        <div className="h-6 md:h-10" />

        {/* Center Content */}
        <div className="relative z-10 max-w-4xl space-y-6 md:space-y-8 my-auto">
          {/* Intro Badge: "hey, im [image] raigen." */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/18 backdrop-blur-md border border-white/30 text-white shadow-sm font-['Poppins',sans-serif] mb-4 sm:mb-6 md:mb-8">
            <span className="text-[1.05rem] md:text-[1.125rem] font-medium tracking-tight">
              hey, im
            </span>
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full overflow-hidden bg-white/90 p-0.5 border border-white/80 shadow-xs flex items-center justify-center shrink-0">
              <img
                src="https://project-images-pi.vercel.app/images/pr.png"
                alt="raigen"
                className="w-full h-full object-cover rounded-full"
                loading="eager"
              />
            </div>
            <span className="font-semibold text-[1.1rem] md:text-[1.2rem] tracking-tight">
              raigen.
            </span>
          </div>

          {/* Heading */}
          <div className="space-y-3">
            <h1 className="text-[clamp(1.9rem,8.5vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-white break-words">
              a Conversion-Focused <br className="hidden sm:inline" />
              <span className="text-[#D4E5F7]">Web designer & engineer.</span>
            </h1>

            <p className="max-w-2xl text-[1rem] sm:text-[1.25rem] md:text-[1.35rem] leading-[1.5] text-white/90 font-normal pt-2">
              I engineer modern websites and web applications for SaaS startups, founders, and
              tech-driven businesses—combining pixel-perfect frontend engineering with conversion
              psychology.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={onExploreWork}
              className="btn-pill btn-on-sky h-10 sm:h-12 md:h-14 px-4 sm:px-6 md:px-8 text-xs sm:text-sm md:text-[1.05rem] font-semibold shadow-md transition-transform hover:-translate-y-0.5 justify-center"
            >
              <span>View My Work</span>
              <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2F6FAE] ml-1" />
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-pill btn-glass h-10 sm:h-12 md:h-14 px-4 sm:px-6 md:px-8 text-xs sm:text-sm md:text-[1.05rem] font-semibold transition-transform hover:-translate-y-0.5 justify-center"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/90 ml-1" />
            </button>
          </div>

          {/* Tags / Pill row */}
          <div className="pt-3 sm:pt-4 flex flex-wrap items-center gap-2 sm:gap-3">
            {techPills.map((pill, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/12 backdrop-blur-sm border border-white/20 text-white/95 text-[0.78rem] sm:text-[0.95rem] font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#B5D2F0]" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Trust Stat Tray */}
        <div className="relative z-10 pt-6 sm:pt-8 mt-4 sm:mt-6 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 text-white/95">
            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 min-w-0">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#B5D2F0] shrink-0" />
              <div className="min-w-0">
                <p className="text-[0.65rem] sm:text-xs font-medium text-white/70 uppercase tracking-wider truncate">Capacity</p>
                <p className="text-xs sm:text-sm font-semibold sm:whitespace-nowrap leading-tight">Max 2 Clients / Mo</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 min-w-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#B5D2F0] shrink-0" />
              <div className="min-w-0">
                <p className="text-[0.65rem] sm:text-xs font-medium text-white/70 uppercase tracking-wider truncate">Fast Turnaround</p>
                <p className="text-xs sm:text-sm font-semibold sm:whitespace-nowrap leading-tight">24-Hr Scope Estimate</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 min-w-0">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#B5D2F0] shrink-0" />
              <div className="min-w-0">
                <p className="text-[0.65rem] sm:text-xs font-medium text-white/70 uppercase tracking-wider truncate">Architecture</p>
                <p className="text-xs sm:text-sm font-semibold sm:whitespace-nowrap leading-tight">Pixel-Perfect Next.js</p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 min-w-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#B5D2F0] shrink-0" />
              <div className="min-w-0">
                <p className="text-[0.65rem] sm:text-xs font-medium text-white/70 uppercase tracking-wider truncate">Deliverable</p>
                <p className="text-xs sm:text-sm font-semibold sm:whitespace-nowrap leading-tight">100% Code Handover</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
