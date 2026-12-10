import { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles, Globe, Mail, ShieldCheck, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { validateWebsiteUrl, validateEmail } from '../../utils/estimator';

interface WebsiteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export function WebsiteReviewModal({ isOpen, onClose, onOpenBooking }: WebsiteReviewModalProps) {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [primaryFriction, setPrimaryFriction] = useState('Visitors leave without taking action');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const frictions = [
    'Visitors leave without taking action',
    'Mobile UX feels broken or cramped',
    'Hard to explain what the product does',
    'Low conversion on signup / checkout buttons'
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

    const urlCheck = validateWebsiteUrl(url);
    if (!urlCheck.isValid) {
      setError(urlCheck.error || 'Please enter a valid website URL.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/website-review', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          websiteUrl: urlCheck.normalizedUrl || url,
          workEmail: email.trim(),
          primaryFocus: primaryFriction,
          websiteSource: typeof window !== 'undefined' ? window.location.href : undefined,
          companyWebsite
        })
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        setError(data?.error || 'Unable to submit your review request right now. Please try again.');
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
      aria-labelledby="review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-[#172A3D]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg max-h-[min(90vh,720px)] flex flex-col bg-[#FBFAF9] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — clean warm off-white, no blue banner */}
        <div className="p-5 sm:p-6 pb-4 bg-[#FBFAF9] border-b border-[#EFEEED] flex items-start justify-between shrink-0">
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF3FC] text-[#285B8D] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#2F6FAE]" />
              <span>3-Point Diagnostic</span>
            </div>
            <h2 id="review-modal-title" className="text-xl sm:text-2xl font-bold text-[#232E38] tracking-[-0.02em]">
              Free Website Review
            </h2>
            <p className="text-xs sm:text-sm text-[#505B65]">
              Identify practical opportunities to improve conversion and UX
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#29333D] hover:bg-[#F4F3F2] flex items-center justify-center shadow-xs border border-[#EFEEED] transition-colors shrink-0 ml-3"
            aria-label="Close review modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content — fully contained with smooth scroll */}
        <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain text-left flex-1 space-y-4">
          {submitted ? (
            <div className="space-y-5 text-center py-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#EAF3FC] text-[#2F6FAE] flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-bold text-[#232E38]">
                  Request Received!
                </h3>
                <p className="text-[#505B65] text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  I will review <strong className="text-[#232E38]">{url}</strong> focusing on{' '}
                  <span className="font-semibold text-[#285B8D]">{primaryFriction}</span> and email your actionable 3-point breakdown to{' '}
                  <strong className="text-[#232E38]">{email}</strong> within 24 hours. Your request has been dispatched to{' '}
                  <strong className="text-[#232E38]">raigenlabs@gmail.com</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4F8FC] border border-[#D4E5F7] text-xs text-[#285B8D] text-left space-y-1.5">
                <p className="font-semibold">What you will receive:</p>
                <p>1. Above-the-fold clarity check (3-second comprehension test)</p>
                <p>2. Mobile responsiveness & touch-target friction audit</p>
                <p>3. Concrete conversion recommendations with before-and-after advice</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-pill btn-secondary flex-1 h-10 sm:h-11 text-xs sm:text-sm font-semibold"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="btn-pill btn-primary flex-1 h-10 sm:h-11 text-xs sm:text-sm font-semibold"
                >
                  Book Call Instead
                </button>
              </div>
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
              {error && (
                <div className="p-3 rounded-xl bg-[#FFEBEE] text-[#C62828] text-xs font-semibold">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="modal-url" className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  Website or Product URL
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7D8790]">
                    <Globe className="w-4 h-4" />
                  </div>
                  <input
                    id="modal-url"
                    type="text"
                    required
                    placeholder="yourdomain.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full h-10 sm:h-11 pl-10 pr-4 rounded-full bg-white border border-[#EFEEED] text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="modal-email" className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  Where Should I Send Your Review?
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#7D8790]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 sm:h-11 pl-10 pr-4 rounded-full bg-white border border-[#EFEEED] text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                  What is your biggest current headache?
                </label>
                <div className="space-y-1.5">
                  {frictions.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setPrimaryFriction(f)}
                      className={`w-full p-2.5 rounded-2xl text-xs font-medium text-left border transition-all ${
                        primaryFriction === f
                          ? 'bg-[#EAF3FC] border-[#2F6FAE] text-[#285B8D] font-semibold'
                          : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-pill btn-primary w-full h-10 sm:h-11 md:h-12 text-xs sm:text-sm md:text-base font-semibold shadow-md transition-transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Dispatching Review Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Request My Free Website Review</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[#7D8790]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#2F6FAE]" />
                  <span>No commitment. No spam. 100% actionable.</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
