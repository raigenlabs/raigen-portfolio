import { Search, PenTool, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

export function HowWeWork() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      tagline: 'Understand your goal, users, and requirements.',
      desc: 'We examine your target audience, conversion objectives, and core product mechanics. We eliminate ambiguous assumptions early so we build the right thing on day one.',
      icon: Search,
      deliverable: 'Defined Scope & Blueprint'
    },
    {
      num: '02',
      title: 'Design & Build',
      tagline: 'Develop the interface around your priorities.',
      desc: 'Clean, production-grade Next.js/React frontend engineering with responsive layouts, accessible typography, and intuitive interaction psychology.',
      icon: PenTool,
      deliverable: 'Functional Staging URL'
    },
    {
      num: '03',
      title: 'Refine',
      tagline: 'Test responsiveness, interactions, and agreed requirements.',
      desc: 'Rigorous cross-device QA, touch-target verification, sub-second page performance optimization, and lighthouse audit compliance.',
      icon: RefreshCw,
      deliverable: 'Zero-Defect Polish'
    },
    {
      num: '04',
      title: 'Deliver',
      tagline: 'Deploy the finished work and hand over the code.',
      desc: 'Seamless production deployment to your infrastructure, comprehensive README documentation, and 100% intellectual property ownership transferred.',
      icon: Send,
      deliverable: '100% Code Handover'
    }
  ];

  return (
    <section id="process" className="scroll-mt-24 md:scroll-mt-28 py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="space-y-4 max-w-2xl text-left mb-12 md:mb-16">
        <p className="text-xs md:text-sm font-semibold tracking-wider text-[#2F6FAE] uppercase">
          05 — How We Work
        </p>
        <h2 className="text-[2.2rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
          From idea to launch. Without the guesswork.
        </h2>
        <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
          You'll know what we're building, what's included, and what happens next. A structured,
          transparent workflow built around speed and clarity.
        </p>
      </div>

      {/* 4 Steps Grid (at most 2 cards per row on any screen width) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-14">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="shell min-w-0 bg-[#F4F3F2] flex flex-col justify-between hover:shadow-[0_16px_40px_rgba(31,45,58,0.08)] transition-all duration-300"
            >
              <div className="shell-inner min-w-0 space-y-4 flex-1 flex flex-col justify-between text-left">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="w-10 h-10 rounded-full bg-[#EAF3FC] text-[#285B8D] font-bold text-sm flex items-center justify-center">
                      {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#F4F8FC] text-[#2F6FAE] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-[#232E38]">
                    {step.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#285B8D]">
                    {step.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#505B65] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFEEED] flex items-center gap-1.5 text-xs font-semibold text-[#2F6FAE]">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{step.deliverable}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editorial Statistics Grid — 4 equal columns on desktop, 2x2 grid on mobile/tablet */}
      <div className="tray">
        <div className="flex flex-col items-center justify-center text-center px-2 py-3 sm:py-4">
          <div className="font-stat font-semibold text-[36px] sm:text-[40px] md:text-[44px] lg:text-[48px] text-[#29333D] tracking-[-0.035em] leading-none mb-2 sm:mb-2.5 select-none">
            14<span className="text-[#397DB9]">.</span>
          </div>
          <span className="font-medium text-[15px] sm:text-[16px] text-[#72808D] leading-snug max-w-[180px]">
            Days average MVP turnaround
          </span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-2 py-3 sm:py-4">
          <div className="font-stat font-semibold text-[36px] sm:text-[40px] md:text-[44px] lg:text-[48px] text-[#29333D] tracking-[-0.035em] leading-none mb-2 sm:mb-2.5 select-none">
            100<span className="text-[#397DB9]">%</span>
          </div>
          <span className="font-medium text-[15px] sm:text-[16px] text-[#72808D] leading-snug max-w-[180px]">
            Direct developer access
          </span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-2 py-3 sm:py-4">
          <div className="font-stat font-semibold text-[36px] sm:text-[40px] md:text-[44px] lg:text-[48px] text-[#29333D] tracking-[-0.035em] leading-none mb-2 sm:mb-2.5 select-none">
            ZERO<span className="text-[#397DB9]">.</span>
          </div>
          <span className="font-medium text-[15px] sm:text-[16px] text-[#72808D] leading-snug max-w-[180px]">
            Bureaucracy or fluff
          </span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-2 py-3 sm:py-4">
          <div className="font-stat font-semibold text-[36px] sm:text-[40px] md:text-[44px] lg:text-[48px] text-[#29333D] tracking-[-0.035em] leading-none mb-2 sm:mb-2.5 select-none">
            99<span className="text-[#397DB9]">+</span>
          </div>
          <span className="font-medium text-[15px] sm:text-[16px] text-[#72808D] leading-snug max-w-[180px]">
            Core Web Vitals score
          </span>
        </div>
      </div>
    </section>
  );
}
