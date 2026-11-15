import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface FloatingNavProps {
  onOpenBooking: () => void;
  onOpenReview: () => void;
}

export function FloatingNav({ onOpenBooking, onOpenReview }: FloatingNavProps) {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 30);

          // Hero / Problem at the very top: no section nav tab is highlighted
          if (window.scrollY < 280) {
            setActiveSection('hero');
            ticking = false;
            return;
          }

          // Near bottom of document: activate FAQ (the final scrollable section in nav)
          const isBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 70;
          if (isBottom) {
            setActiveSection('faq');
            ticking = false;
            return;
          }

          // First-principles scroll spy using getBoundingClientRect()
          // Immune to CSS transform, Reveal container offsets, and offsetParent nesting
          const sections = ['work', 'services', 'process', 'faq'];
          // 240px threshold accounts for the floating navbar (~70px) plus natural reading clearance
          const threshold = 240;

          const current = [...sections].reverse().find((id) => {
            const el = document.getElementById(id);
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            return rect.top <= threshold;
          });

          if (current) {
            setActiveSection(current);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setActiveSection('hero');
  };

  const navLinks = [
    { id: 'work', label: 'Selected Work', href: '#work' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'process', label: 'Process', href: '#process' },
    { id: 'faq', label: 'FAQ', href: '#faq' },
    { id: 'review', label: 'Free Review', href: '#review' },
  ];

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4 md:pt-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto w-full max-w-[880px] min-w-0 h-[52px] sm:h-[60px] md:h-[68px] px-2.5 sm:px-3 md:px-4 rounded-full flex items-center justify-between gap-2 transition-all duration-300 ${
            scrolled
              ? 'bg-white/90 backdrop-blur-xl shadow-[0_12px_40px_rgba(23,42,61,0.12)] border border-white/80'
              : 'bg-white/85 backdrop-blur-lg shadow-[0_8px_30px_rgba(31,45,58,0.08)] border border-white/70'
          }`}
        >
          {/* Brand */}
          <a
            href="#hero"
            onClick={handleBrandClick}
            className="flex items-center gap-2 sm:gap-2.5 pl-1.5 sm:pl-2 py-1 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6FAE] rounded-full"
            aria-label="raigen home"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden bg-[#EAF3FC] border border-[#D4E5F7] flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105">
              <img
                src="https://project-images-pi.vercel.app/images/pr.png"
                alt="raigen"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <span className="font-bold text-[1rem] sm:text-[1.15rem] tracking-tight text-[#232E38]">
              raigen<span className="text-[#2F6FAE]">.</span>
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              if (link.id === 'review') {
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={onOpenReview}
                    className="h-11 px-4 rounded-full inline-flex items-center justify-center text-[0.95rem] text-[#505B65] hover:text-[#232E38] hover:bg-[#F4F8FC] transition-all duration-200 cursor-pointer font-medium"
                  >
                    {link.label}
                  </button>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`h-11 px-4 rounded-full inline-flex items-center justify-center text-[0.95rem] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#EAF3FC] text-[#285B8D] font-semibold shadow-xs'
                      : 'text-[#505B65] hover:text-[#232E38] hover:bg-[#F4F8FC] font-medium'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="btn-pill h-8 sm:h-9 md:h-11 px-3 sm:px-4 md:px-5 text-xs sm:text-sm md:text-[0.95rem] font-semibold bg-[#2F6FAE] text-white hover:bg-[#285B8D] shadow-xs hover:shadow-sm transition-all active:scale-95 shrink-0"
            >
              <span>Book Call</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>

            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#29333D] hover:bg-[#F4F8FC] transition-colors focus:outline-none shrink-0"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 bg-[#172A3D]/40 backdrop-blur-xs flex flex-col justify-start pt-20 px-4 pb-6 md:hidden animate-fade-in"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm mx-auto bg-white rounded-[28px] p-5 shadow-2xl border border-white/80 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;

                if (link.id === 'review') {
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenReview();
                      }}
                      className="h-10 px-3.5 rounded-full flex items-center text-sm font-medium text-[#29333D] hover:bg-[#F4F8FC] transition-colors text-left w-full cursor-pointer"
                    >
                      {link.label}
                    </button>
                  );
                }

                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleNavClick(e, link.id);
                    }}
                    className={`h-10 px-3.5 rounded-full flex items-center text-sm transition-colors ${
                      isActive
                        ? 'bg-[#EAF3FC] text-[#285B8D] font-semibold'
                        : 'text-[#29333D] hover:bg-[#F4F8FC] font-medium'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#EFEEED] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReview();
                }}
                className="w-full h-10 rounded-full bg-[#EAF3FC] text-[#285B8D] font-semibold text-xs sm:text-sm font-['Plus_Jakarta_Sans',sans-serif] flex items-center justify-center gap-1.5 hover:bg-[#D4E5F7] transition-colors"
              >
                <span>Free Website Review</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full h-10 rounded-full bg-[#2F6FAE] text-white font-semibold text-xs sm:text-sm font-['Plus_Jakarta_Sans',sans-serif] flex items-center justify-center gap-1.5 hover:bg-[#285B8D] shadow-sm transition-colors"
              >
                <span>Book Strategy Call</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
