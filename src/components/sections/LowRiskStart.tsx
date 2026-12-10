import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Shield, Send, Globe, Mail, Loader2 } from 'lucide-react';
import { validateWebsiteUrl, validateEmail } from '../../utils/estimator';

interface LowRiskStartProps {
  onOpenBooking: () => void;
}

export function LowRiskStart({ onOpenBooking }: LowRiskStartProps) {
  const [url, setUrl] = useState('');
  const [email, setEmail] = useState('');
  const [primaryConcern, setPrimaryConcern] = useState('High bounce rate / visitors leave');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const concerns = [
    'High bounce rate / visitors leave',
    'Mobile UX feels broken / cramped',
    'Product value is hard to explain',
    'Stuck in Figma / Need MVP built'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);

    const urlCheck = validateWebsiteUrl(url);
    if (!urlCheck.isValid) {
      setError(urlCheck.error || 'Please provide a valid website address or domain.');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please provide a valid email address so I can send the review.');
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
          primaryFocus: primaryConcern,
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
    <section id="review" className="py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      <div className="shell bg-[#F4F3F2] p-3.5 sm:p-8 md:p-12">
        <div className="shell-inner p-4 sm:p-8 md:p-10 space-y-8 sm:space-y-10">
          {/* Header */}
          <div className="space-y-4 max-w-2xl text-left">
            <h2 className="text-[2.2rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
              Not sure what your website needs? Start small.
            </h2>
            <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
              Send me your website or product idea. I'll identify three practical opportunities,
              explain the potential improvements, and suggest a sensible next step.
            </p>
            <p className="text-sm font-semibold text-[#285B8D]">
              No commitment. No generic sales pitch. Just actionable feedback.
            </p>
          </div>

          {/* Interactive Form or Confirmation */}
          {submitted ? (
            <div className="p-8 rounded-[32px] bg-[#EAF3FC] border border-[#B5D2F0] text-left space-y-4 animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-[#2F6FAE] text-white flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-[#232E38]">
                  Website Review Request Received!
                </h3>
                <p className="text-[#505B65] text-sm">
                  I will review <span className="font-semibold text-[#232E38]">{url}</span> focusing on{' '}
                  <span className="font-semibold text-[#285B8D]">{primaryConcern}</span> and email your
                  actionable 3-point diagnostic report to <span className="font-semibold text-[#232E38]">{email}</span> within 24 hours.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-pill btn-secondary h-9 sm:h-11 px-4 sm:px-5 text-xs font-semibold"
                >
                  Submit Another URL
                </button>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="btn-pill btn-primary h-9 sm:h-11 px-4 sm:px-6 text-xs sm:text-sm font-semibold"
                >
                  <span>Book Free Strategy Call Instead</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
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
                <div className="p-4 rounded-2xl bg-[#FFEBEE] border border-[#FFCDD2] text-[#C62828] text-sm font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="website-url" className="text-xs font-semibold text-[#232E38] uppercase tracking-wider block">
                    Your Website or Staging URL
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7D8790]">
                      <Globe className="w-4 h-4" />
                    </div>
                    <input
                      id="website-url"
                      type="text"
                      placeholder="e.g. yourstartup.com"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      required
                      className="w-full h-14 pl-11 pr-4 rounded-full bg-[#FBFAF9] border border-[#EFEEED] text-[#29333D] placeholder-[#7D8790] focus:outline-none focus:ring-2 focus:ring-[#2F6FAE] focus:bg-white text-sm sm:text-base transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="user-email" className="text-xs font-semibold text-[#232E38] uppercase tracking-wider block">
                    Where Should I Send The Review?
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#7D8790]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="user-email"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full h-14 pl-11 pr-4 rounded-full bg-[#FBFAF9] border border-[#EFEEED] text-[#29333D] placeholder-[#7D8790] focus:outline-none focus:ring-2 focus:ring-[#2F6FAE] focus:bg-white text-sm sm:text-base transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Primary Concern Selection */}
              <div className="space-y-2.5">
                <span className="text-xs font-semibold text-[#232E38] uppercase tracking-wider block">
                  What is your biggest current concern?
                </span>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {concerns.map((c) => {
                    const isSelected = primaryConcern === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setPrimaryConcern(c)}
                        className={`min-h-[40px] h-auto py-2 px-3.5 sm:px-4 rounded-full text-xs font-medium text-left transition-all max-w-full ${
                          isSelected
                            ? 'bg-[#EAF3FC] text-[#285B8D] border border-[#B5D2F0] font-semibold'
                            : 'bg-[#FBFAF9] text-[#505B65] border border-[#EFEEED] hover:bg-white'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-pill btn-primary w-full sm:w-auto h-10 sm:h-12 md:h-14 px-5 sm:px-8 md:px-9 text-xs sm:text-sm md:text-[1.05rem] font-semibold shadow-md transition-transform hover:-translate-y-0.5 justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Dispatching Review Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Get My Free Website Review</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2 text-xs text-[#7D8790]">
                  <Shield className="w-4 h-4 text-[#2F6FAE]" />
                  <span>100% confidential. No spam, ever.</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
