import { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowUpRight } from 'lucide-react';

interface FAQProps {
  onOpenBooking: () => void;
  onOpenReview: () => void;
}

export function FAQ({ onOpenBooking, onOpenReview }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Why do you only accept 2 client projects per month?',
      answer:
        'To ensure direct founder-to-engineer collaboration. Unlike traditional agencies that pitch with senior executives and hand off execution to juniors, I personally engineer every line of code, wireframe, and interaction. Capping capacity at two projects preserves rapid communication, sub-second performance polish, and zero bureaucratic drag.'
    },
    {
      question: 'What tech stack do you engineer with?',
      answer:
        'I specialize in production Next.js, React 19, TypeScript, and modern Tailwind CSS. Every codebase is cleanly architected with modular components, fully responsive layouts, accessible semantic HTML, and zero third-party bloat. You receive full intellectual property and a clean Git repository upon completion.'
    },
    {
      question: 'How long does a typical engagement take?',
      answer:
        'High-conversion landing pages generally take 10 to 14 business days from kickoff to live deployment. Full MVP web application interfaces typically take 3 to 4 weeks. For founders on urgent timelines, a fast-track sprint option is available to expedite delivery.'
    },
    {
      question: 'Do I need finished Figma designs before reaching out?',
      answer:
        'No. Many clients come with a rough Notion doc, an unvalidated product thesis, or an existing website that is leaking conversions. I can handle everything from value proposition architecture and wireframing to high-fidelity frontend execution. If you already have polished Figma designs, I translate them into pixel-accurate code.'
    },
    {
      question: 'How does pricing and payment work?',
      answer:
        'Every engagement operates on a fixed-price estimate with defined milestones and deliverables. You will never receive a surprise bill. Payment is typically structured as 50% upfront to lock in one of the two monthly calendar spots, and 50% upon final delivery, QA verification, and production handoff.'
    },
    {
      question: 'What happens after code delivery and launch?',
      answer:
        'You receive a comprehensive walkthrough, repository handover, production deployment to your infrastructure (such as Vercel or Cloudflare), and 14 days of dedicated post-launch support to resolve any questions or fine-tune interactions.'
    },
    {
      question: 'Can I get actionable feedback on my current website first?',
      answer:
        'Yes. You can request a free 3-point website review. Submit your website or product URL, and I will identify three concrete opportunities to improve your navigation clarity, mobile ergonomics, and conversion psychology within 24 hours.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-24 md:scroll-mt-28 py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="space-y-4 max-w-2xl text-left mb-12 md:mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAF3FC] text-[#285B8D] text-xs font-semibold uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5" />
          Frequently Asked Questions
        </div>
        <h2 className="text-[2.2rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
          Everything you need to know before we build.
        </h2>
        <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
          Clear answers about timelines, deliverables, engineering standards, and the collaboration
          process.
        </p>
      </div>

      {/* Accordion in Nested Shell Container */}
      <div className="shell bg-[#F4F3F2] p-3.5 sm:p-8 md:p-12 mb-8 sm:mb-10">
        <div className="shell-inner p-3.5 sm:p-8 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const headingId = `faq-heading-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={index}
                className={`rounded-[20px] sm:rounded-[24px] transition-all duration-200 border ${
                  isOpen
                    ? 'bg-[#F9F8F7] border-[#D4E5F7] shadow-xs'
                    : 'bg-white border-[#EFEEED] hover:border-[#D4E5F7]/80'
                }`}
              >
                <button
                  type="button"
                  id={headingId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FAE] rounded-[20px] sm:rounded-[24px]"
                >
                  <span className="text-sm sm:text-lg font-semibold text-[#232E38] tracking-tight">
                    {faq.question}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#EAF3FC] text-[#2F6FAE] rotate-180'
                        : 'bg-[#F4F3F2] text-[#7D8790]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={headingId}
                    className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#505B65] leading-relaxed animate-fade-in"
                  >
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact / Founder Call CTA Card with Oversized Floating Conversation Emblem */}
      <div className="relative overflow-hidden rounded-[28px] sm:rounded-[40px] bg-[#EAF3FC] shadow-[0_20px_48px_rgba(35,76,116,0.14),0_6px_18px_rgba(47,111,174,0.08)] hover:shadow-[0_24px_56px_rgba(35,76,116,0.18),0_8px_24px_rgba(47,111,174,0.10)] transition-shadow duration-300 p-6 sm:p-10 md:p-12 group">
        {/* Oversized Floating Conversation Emblem (top-right, tilted 12deg, safely clamped on mobile) */}
        <div
          className="absolute top-2 right-2 sm:-top-5 sm:-right-3 md:-top-6 md:-right-4 lg:-top-7 lg:-right-4 w-[72px] h-[72px] sm:w-[112px] sm:h-[112px] md:w-[124px] md:h-[124px] rotate-[12deg] group-hover:rotate-[14deg] group-hover:scale-105 transition-transform duration-300 ease-out pointer-events-none select-none z-10"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 140 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_10px_24px_rgba(35,76,116,0.14)]"
          >
            <defs>
              {/* Powder-blue tonal gradient for back bubble */}
              <linearGradient id="backBubbleGrad" x1="40" y1="14" x2="124" y2="82" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#CDE6FA" />
                <stop offset="50%" stopColor="#B8D6F4" />
                <stop offset="100%" stopColor="#A2CAED" />
              </linearGradient>

              {/* Pale white / subtle blue gradient for front bubble */}
              <linearGradient id="frontBubbleGrad" x1="14" y1="48" x2="96" y2="120" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="75%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F4F8FC" />
              </linearGradient>

              {/* Dimensional soft drop shadow for front bubble */}
              <filter id="foreBubbleShadow" x="-4" y="38" width="118" height="106" filterUnits="userSpaceOnUse">
                <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#1E4369" floodOpacity="0.12" />
              </filter>

              {/* Soft ambient shadow for back bubble */}
              <filter id="backBubbleShadow" x="18" y="6" width="118" height="92" filterUnits="userSpaceOnUse">
                <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#285B8D" floodOpacity="0.08" />
              </filter>
            </defs>

            {/* Background Bubble: Soft powder blue (#B8D6F4) with organic fluid geometry */}
            <g filter="url(#backBubbleShadow)">
              <path
                d="M74 14C95 14 122 24 122 46C122 66 98 76 76 76C70 76 63 79 56 84C57.2 79 56.4 75.8 52 75C36 72 28 60 28 46C28 25 53 14 74 14Z"
                fill="url(#backBubbleGrad)"
              />
              <path
                d="M48 24C62 19 86 19 104 26"
                stroke="#EAF4FD"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.65"
              />
            </g>

            {/* Foreground Bubble: Pale white/soft blue with soft dimensional depth, overlapping front-left */}
            <g filter="url(#foreBubbleShadow)">
              <path
                d="M54 48C78 48 98 62 98 81C98 100 76 114 54 114C47.5 114 41 117 33.5 123C35 117.5 34.2 113.8 30 112.5C14 109 8 96 8 81C8 62 30 48 54 48Z"
                fill="url(#frontBubbleGrad)"
                stroke="#EDF4FB"
                strokeWidth="1.2"
              />
              {/* Minimalist, elegant conversation dots */}
              <circle cx="38" cy="81" r="3.2" fill="#B4D3F1" />
              <circle cx="53" cy="81" r="3.2" fill="#B4D3F1" />
              <circle cx="68" cy="81" r="3.2" fill="#B4D3F1" />
            </g>
          </svg>
        </div>

        {/* Content & Action Layout: Asymmetric Left Content with Buttons Below */}
        <div className="max-w-xl pr-16 sm:pr-28 md:pr-36 space-y-6 text-left">
          {/* Typography: Left-aligned, generous spacing, heading never collides with emblem */}
          <div className="space-y-2">
            <h3 className="text-[20px] sm:text-[22px] font-semibold text-[#29333D] tracking-tight leading-snug">
              Have a specific question not covered here?
            </h3>
            <p className="text-[15px] sm:text-[16px] text-[#505B65] font-normal leading-relaxed">
              Let's discuss your requirements directly on a free 30-minute founder call.
            </p>
          </div>

          {/* Buttons: Aligned horizontally on desktop, equal height, balanced widths */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenReview}
              className="h-9 sm:h-11 md:h-12 px-4 sm:px-6 md:px-7 rounded-full bg-white hover:bg-[#F9F8F7] text-[#29333D] text-xs sm:text-sm font-['Plus_Jakarta_Sans',sans-serif] font-semibold shadow-[0_2px_8px_rgba(47,111,174,0.08)] transition-all duration-200 inline-flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#397DB9]"
            >
              <span>Free Review</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7D8790]" />
            </button>
            <button
              type="button"
              onClick={onOpenBooking}
              className="h-9 sm:h-11 md:h-12 px-4 sm:px-6 md:px-7 rounded-full bg-[#397DB9] hover:bg-[#2F6FAE] text-white text-xs sm:text-sm font-['Plus_Jakarta_Sans',sans-serif] font-semibold shadow-[0_4px_16px_rgba(57,125,185,0.28)] hover:shadow-[0_6px_20px_rgba(57,125,185,0.35)] transition-all duration-200 inline-flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#397DB9]"
            >
              <span>Book Call</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
