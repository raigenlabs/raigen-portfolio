import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Smartphone, Compass, Lightbulb, Code2 } from 'lucide-react';

interface TheProblemProps {
  onOpenReview: () => void;
}

export function TheProblem({ onOpenReview }: TheProblemProps) {
  const [selectedIssue, setSelectedIssue] = useState<number>(0);

  const problems = [
    {
      id: 0,
      icon: Compass,
      question: 'Visitors leave?',
      solution: 'Make the experience clearer and easier to navigate.',
      detail:
        'When high-intent visitors land on your page, cognitive overload causes them to bounce. I eliminate visual noise, clarify value propositions within 3 seconds, and structure effortless paths to conversion.',
      metric: 'Bounce rate reduction: -35% average'
    },
    {
      id: 1,
      icon: Smartphone,
      question: 'Mobile UX feels broken?',
      solution: 'Build responsive interfaces that work across screens.',
      detail:
        'Over 60% of traffic originates on mobile devices. I engineer fluid layouts with 52px+ touch targets, natural thumb-zone ergonomics, zero horizontal overflow, and crisp typography scaled with clamp().',
      metric: 'Mobile conversion parity achieved'
    },
    {
      id: 2,
      icon: Lightbulb,
      question: 'Your product is hard to explain?',
      solution: 'Turn complex functionality into intuitive user experiences.',
      detail:
        'Deep tech, APIs, and multi-sided SaaS can overwhelm prospective customers. I convert abstract features into interactive previews, scannable visual workflows, and digestible benefit diagrams.',
      metric: 'Customer time-to-value drastically shortened'
    },
    {
      id: 3,
      icon: Code2,
      question: 'Your idea is stuck in a document?',
      solution: 'Turn it into a working, polished web experience.',
      detail:
        'Founders lose momentum when designs languish in Figma or Notion specs. I jump straight into functional frontend development with Next.js/React, delivering a shippable web experience in weeks, not months.',
      metric: 'From specification to live URL in 14 days'
    }
  ];

  return (
    <section id="problems" className="py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      {/* Section Header */}
      <div className="space-y-4 max-w-2xl mb-12 md:mb-16">
        <p className="text-xs md:text-sm font-semibold tracking-wider text-[#2F6FAE] uppercase">
          02 — The Problem I Solve
        </p>
        <h2 className="text-[2.2rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
          Your website should do more than look good.
        </h2>
        <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
          Aesthetic appeal without conversion psychology is just digital decor. I solve the core
          friction points that prevent modern tech companies from converting visitors into loyal
          users.
        </p>
      </div>

      {/* 4 Problem-Solution Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
        {problems.map((item, index) => {
          const Icon = item.icon;
          const isSelected = selectedIssue === index;

          return (
            <div
              key={item.id}
              onClick={() => setSelectedIssue(index)}
              className={`shell min-w-0 transition-all duration-300 cursor-pointer text-left ${
                isSelected
                  ? 'ring-2 ring-[#6399CF]/40 shadow-[0_16px_45px_rgba(47,111,174,0.12)]'
                  : 'hover:shadow-[0_12px_36px_rgba(31,45,58,0.08)]'
              }`}
            >
              <div className="shell-inner min-w-0 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#EAF3FC] text-[#2F6FAE] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold text-[#7D8790] uppercase tracking-wider">
                    0{index + 1}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#232E38] tracking-tight">
                    {item.question}
                  </h3>
                  <p className="text-[1.05rem] font-semibold text-[#285B8D]">
                    {item.solution}
                  </p>
                </div>

                <p className="text-[0.98rem] text-[#505B65] leading-relaxed">
                  {item.detail}
                </p>

                <div className="pt-3 border-t border-[#EFEEED] flex items-center gap-2 text-xs font-semibold text-[#285B8D]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F6FAE]" />
                  <span>{item.metric}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Opportunity Callout Banner in Sky Shell */}
      <div className="shell-sky flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 md:gap-8 p-5 sm:p-8 md:p-12 shadow-[0_16px_40px_rgba(47,111,174,0.08)]">
        <div className="space-y-2 text-left max-w-xl min-w-0">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#232E38] tracking-tight">
            Have a website already?
          </h3>
          <p className="text-base text-[#505B65] leading-relaxed">
            Get a free, quick review of three practical opportunities to improve your layout,
            messaging, and conversion rate.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenReview}
          className="btn-pill btn-primary w-full md:w-auto min-h-[44px] sm:h-12 md:h-14 px-4 sm:px-8 text-xs sm:text-sm md:text-[1.05rem] font-semibold shrink-0 shadow-md transition-transform hover:-translate-y-0.5 justify-center"
        >
          <span>Request My Free Website Review</span>
          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
        </button>
      </div>
    </section>
  );
}
