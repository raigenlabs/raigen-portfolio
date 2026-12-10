import { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { validateEmail, getMonthlyAvailability } from '../../utils/estimator';

interface StrategyCallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StrategyCallModal({ isOpen, onClose }: StrategyCallModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('High-Conversion Landing Page');
  const [selectedDate, setSelectedDate] = useState('Tomorrow, 2:00 PM EST');
  const [projectGoal, setProjectGoal] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const availability = getMonthlyAvailability();

  const slots = [
    'Tomorrow, 10:00 AM EST',
    'Tomorrow, 2:00 PM EST',
    'Thursday, 11:30 AM EST',
    'Friday, 3:00 PM EST'
  ];

  const types = [
    'High-Conversion Landing Page',
    'Frontend Web Application',
    'MVP & Founder Interface',
    'Website Improvements & Polish'
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);

    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/book-meeting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          selectedDate,
          projectGoal: projectGoal.trim(),
          websiteSource: typeof window !== 'undefined' ? window.location.href : undefined,
          companyWebsite
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setError(data?.error || 'Unable to submit your booking request right now. Please try again.');
        return;
      }

      setSubmitted(true);
    } catch {
      setError('Network error while sending your request. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-[#172A3D]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl max-h-[min(90vh,740px)] flex flex-col bg-[#FBFAF9] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — clean warm off-white, no blue banner */}
        <div className="p-5 sm:p-6 pb-4 bg-[#FBFAF9] border-b border-[#EFEEED] flex items-start justify-between shrink-0">
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF3FC] text-[#285B8D] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#2F6FAE]" />
              <span>Direct Founder Strategy Call</span>
            </div>
            <h2 id="booking-title" className="text-xl sm:text-2xl font-bold text-[#232E38] tracking-[-0.02em]">
              Book Your Free Strategy Call
            </h2>
            <p className="text-xs sm:text-sm text-[#505B65]">
              30-minute high-impact video call with raigen
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#29333D] hover:bg-[#F4F3F2] flex items-center justify-center shadow-xs border border-[#EFEEED] transition-colors shrink-0 ml-3"
            aria-label="Close booking modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content — fully contained with smooth scroll */}
        <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain text-left flex-1 space-y-5">
          {submitted ? (
            <div className="space-y-5 text-center py-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EAF3FC] text-[#2F6FAE] flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#232E38]">
                  Call Request Received!
                </h3>
                <p className="text-[#505B65] text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-[#232E38]">{name}</strong>. Your strategy call request for{' '}
                  <span className="font-semibold text-[#285B8D]">{projectType}</span> on{' '}
                  <span className="font-semibold text-[#285B8D]">{selectedDate}</span> has been dispatched to{' '}
                  <strong className="text-[#232E38]">raigenlabs@gmail.com</strong>.
                </p>
                <p className="text-xs text-[#7D8790]">
                  A calendar invite and meeting details will be sent to{' '}
                  <span className="font-semibold text-[#232E38]">{email}</span> within 24 hours.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4F3F2] text-xs text-[#505B65] text-left space-y-1.5">
                <p className="font-semibold text-[#232E38]">What happens during our call:</p>
                <p>• Review your current concept or existing product friction</p>
                <p>• Map out fixed deliverables, tech architecture, and timeline</p>
                <p>• Deliver a locked-in proposal with no runaway scope</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-pill btn-primary h-10 sm:h-11 px-6 sm:px-8 text-xs sm:text-sm font-semibold mx-auto"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="companyWebsite"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              {/* Exclusivity pill */}
              <div className="p-3.5 rounded-2xl bg-[#F4F8FC] border border-[#D4E5F7] flex items-center gap-2.5 text-xs text-[#285B8D]">
                <ShieldCheck className="w-4 h-4 text-[#2F6FAE] shrink-0" />
                <span>
                  <strong>Strict 2 client/month cap:</strong> {availability.monthName} has {availability.remainingSlots} slot remaining.
                </span>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#FFEBEE] text-[#C62828] text-xs font-semibold">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="caller-name" className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                    Your Name
                  </label>
                  <input
                    id="caller-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Miller"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-11 px-4 rounded-full bg-white border border-[#EFEEED] text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="caller-email" className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                    Work Email
                  </label>
                  <input
                    id="caller-email"
                    type="email"
                    required
                    placeholder="alex@startup.io"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-4 rounded-full bg-white border border-[#EFEEED] text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  Project Engagement Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {types.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProjectType(t)}
                      className={`p-2.5 rounded-2xl text-xs font-medium text-left border transition-all ${
                        projectType === t
                          ? 'bg-[#EAF3FC] border-[#2F6FAE] text-[#285B8D] font-semibold'
                          : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  Select a Convenient Time Slot
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSelectedDate(s)}
                      className={`p-2.5 rounded-2xl text-xs font-medium text-left border transition-all flex items-center gap-1.5 ${
                        selectedDate === s
                          ? 'bg-[#2F6FAE] text-white border-[#2F6FAE] font-semibold'
                          : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                      }`}
                    >
                      <Clock className="w-3 h-3 shrink-0" />
                      <span className="truncate">{s}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="project-summary" className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  Brief Overview of What You're Building (Optional)
                </label>
                <textarea
                  id="project-summary"
                  rows={2}
                  placeholder="e.g. We are building a B2B SaaS tool and need a high-converting landing page + dashboard."
                  value={projectGoal}
                  onChange={(e) => setProjectGoal(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-white border border-[#EFEEED] text-xs focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-pill btn-primary w-full h-10 sm:h-11 md:h-12 text-xs sm:text-sm md:text-base font-semibold shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Dispatching Request...</span>
                  </>
                ) : (
                  <>
                    <span>Reserve Free Strategy Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
