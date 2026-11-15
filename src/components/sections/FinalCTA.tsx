import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Github, Instagram, Calendar, Sparkles } from 'lucide-react';
import { SkyVideoBackground } from '../media/SkyVideoBackground';
import { getMonthlyAvailability } from '../../utils/estimator';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export function FinalCTA({ onOpenBooking }: FinalCTAProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const availability = getMonthlyAvailability();

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('raigenlabs@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <footer id="contact" className="pt-10 pb-12 px-4 md:px-8 max-w-[1400px] mx-auto">
      {/* Open Sky Finale Container */}
      <div className="relative isolate min-h-[75svh] md:min-h-[80svh] rounded-[28px] sm:rounded-[36px] md:rounded-[56px] overflow-hidden bg-[#1E4369] text-white flex flex-col justify-between p-5 sm:p-12 md:p-20 shadow-[0_24px_70px_rgba(23,42,61,0.22)]">
        {/* Looping Sky Video with strong contrast overlay */}
        <SkyVideoBackground overlayClassName="bg-[rgba(15,39,66,0.48)]" />

        {/* Top Capacity Banner */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2 rounded-full bg-white/18 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B5D2F0] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#6399CF]" />
            </span>
            <span>
              {availability.monthName} {availability.year}:{' '}
              <strong className="font-semibold text-[#D4E5F7]">
                {availability.remainingSlots} of {availability.totalCapacity} Spot Available
              </strong>
            </span>
          </div>

          <div className="text-white/80 text-xs sm:text-sm font-medium">
            Next Opening: November 2026
          </div>
        </div>

        {/* Center Conversion Pitch */}
        <div className="relative z-10 max-w-3xl space-y-5 sm:space-y-6 my-auto py-6 sm:py-10 text-left">
          <div className="space-y-2 sm:space-y-3">
            <h2 className="text-[clamp(1.85rem,7.5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-white break-words">
              You Bring the Vision. <br className="hidden sm:inline" />
              <span className="text-[#D4E5F7]">Let’s Build the Experience.</span>
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4 max-w-2xl text-white/90 text-sm sm:text-lg leading-relaxed font-normal">
            <p>
              Due to the hands-on nature of custom engineering builds, I only accept{' '}
              <strong className="text-white font-semibold underline decoration-[#6399CF] underline-offset-4">
                2 new client projects per month
              </strong>{' '}
              to ensure maximum execution quality and speed.
            </p>
            <p className="text-white/80 text-xs sm:text-base">
              Tell me what you're building, and I’ll respond within 24 hours with a defined scope,
              timeline, and fixed estimate.
            </p>
          </div>

          {/* Booking CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-3 sm:pt-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-pill btn-on-sky h-10 sm:h-12 md:h-14 px-4 sm:px-7 md:px-9 text-xs sm:text-sm md:text-[1.05rem] font-semibold shadow-xl transition-transform hover:-translate-y-0.5 active:scale-95 justify-center"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#2F6FAE]" />
              <span>Book Your Free Strategy Call</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#2F6FAE]" />
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-pill btn-glass h-10 sm:h-12 md:h-14 px-4 sm:px-6 md:px-7 text-xs sm:text-sm md:text-[0.95rem] font-semibold transition-transform hover:-translate-y-0.5 justify-center"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-[#81C784]" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>raigenlabs@gmail.com</span>
                  <Copy className="w-3.5 h-3.5 text-white/70" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Open-Sky Finale Footer Info */}
        <div className="relative z-10 pt-8 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-6 text-white/80 text-sm">
          <div className="space-y-1.5 text-center md:text-left">
            <p className="font-semibold text-white text-base leading-tight">
              <span>raigen<span className="text-[#B5D2F0]">.</span></span>
              <span className="block text-white/80 text-xs sm:text-sm font-normal mt-0.5">
                Web Designer and Engineer
              </span>
            </p>
            <p className="text-white/70 text-xs">
              Building under{' '}
              <a
                href="https://raigen.ai.studio"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-white/90 hover:text-white underline decoration-white/40 hover:decoration-white underline-offset-2 transition-colors"
              >
                <span>Raigen Studios</span>
              </a>{' '}
              · All rights reserved
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/12 hover:bg-white/22 text-white text-[11px] sm:text-xs font-semibold font-['Plus_Jakarta_Sans',sans-serif] transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </button>

            <a
              href="https://github.com/raigenlabs"
              target="_blank"
              rel="noreferrer"
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/12 hover:bg-white/22 text-white text-[11px] sm:text-xs font-semibold font-['Plus_Jakarta_Sans',sans-serif] transition-colors flex items-center gap-1.5"
              aria-label="Visit raigenlabs on GitHub"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://instagram.com/buildwithraghav1"
              target="_blank"
              rel="noreferrer"
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/12 hover:bg-white/22 text-white text-[11px] sm:text-xs font-semibold font-['Plus_Jakarta_Sans',sans-serif] transition-colors flex items-center gap-1.5"
              aria-label="Follow buildwithraghav1 on Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
