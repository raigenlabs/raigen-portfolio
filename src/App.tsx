import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { FloatingNav } from './components/navigation/FloatingNav';
import { Hero } from './components/sections/Hero';
import { TheProblem } from './components/sections/TheProblem';
import { SelectedWork } from './components/sections/SelectedWork';
import { WhatICanBuild } from './components/sections/WhatICanBuild';
import { HowWeWork } from './components/sections/HowWeWork';
import { FAQ } from './components/sections/FAQ';
import { LowRiskStart } from './components/sections/LowRiskStart';
import { FinalCTA } from './components/sections/FinalCTA';
import { ProjectDetailModal } from './components/modals/ProjectDetailModal';
import { StrategyCallModal } from './components/modals/StrategyCallModal';
import { EstimatorModal } from './components/modals/EstimatorModal';
import { WebsiteReviewModal } from './components/modals/WebsiteReviewModal';
import { Project } from './data/projects';
import { ServiceType } from './utils/estimator';

import { SEO } from './components/seo/SEO';
import { Reveal } from './components/common/Reveal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [estimatorService, setEstimatorService] = useState<ServiceType>('landing-page');

  const handleOpenEstimator = (svc?: ServiceType) => {
    if (svc) setEstimatorService(svc);
    setIsEstimatorOpen(true);
  };

  const handleScrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Compute dynamic, view-specific SEO metadata
  const seoConfig = (() => {
    if (selectedProject) {
      return {
        title: `${selectedProject.title} — Case Study & Architecture | raigen.`,
        description: `Explore ${selectedProject.title}: ${selectedProject.tagline} Challenge: ${selectedProject.challenge} Focus: ${selectedProject.focus.join(', ')}.`,
        type: 'article' as const,
        structuredData: {
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: selectedProject.title,
          description: selectedProject.description,
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web',
          author: {
            '@type': 'Person',
            name: 'raigen'
          }
        }
      };
    }

    if (isBookingOpen) {
      return {
        title: 'Book Your Free Strategy Call | raigen. — Raigen Studios',
        description: 'Schedule a 30-minute founder strategy session with raigen. Direct review, fixed proposal, and strictly 2 client projects per month.',
        type: 'website' as const,
      };
    }

    if (isReviewOpen) {
      return {
        title: 'Free 3-Point Website Review | raigen. — Raigen Studios',
        description: 'Get an actionable, confidential 3-point diagnostic review of your website clarity, mobile UX, and conversion opportunities.',
        type: 'website' as const,
      };
    }

    if (isEstimatorOpen) {
      return {
        title: 'Project Scope & Pricing Estimator | raigen. — Raigen Studios',
        description: 'Calculate upfront scope, delivery timeline, and transparent investment for your landing page, MVP, or frontend web application.',
        type: 'website' as const,
      };
    }

    return {
      title: 'raigen. — Conversion-Focused Web Designer & Engineer',
      description: 'I engineer modern websites and web applications for SaaS startups, founders, and tech-driven businesses—combining pixel-perfect frontend engineering with conversion psychology.',
      type: 'website' as const,
    };
  })();

  return (
    <div className="min-h-screen w-full max-w-full min-w-0 overflow-x-clip bg-[#FBFAF9] text-[#29333D] font-sans antialiased selection:bg-[#D4E5F7] selection:text-[#285B8D] flex flex-col">
      {/* Dynamic SEO Helmet */}
      <SEO
        title={seoConfig.title}
        description={seoConfig.description}
        type={seoConfig.type}
        structuredData={seoConfig.structuredData}
      />
      {/* Floating Frosted Glass Navigation Pill */}
      <FloatingNav
        onOpenBooking={() => setIsBookingOpen(true)}
        onOpenReview={() => setIsReviewOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1 w-full max-w-full min-w-0 overflow-x-clip space-y-12 sm:space-y-16 md:space-y-24">
        {/* 01 — HERO */}
        <Reveal direction="up" delay={0}>
          <Hero
            onOpenBooking={() => setIsBookingOpen(true)}
            onExploreWork={handleScrollToWork}
          />
        </Reveal>

        {/* 02 — THE PROBLEM I SOLVE */}
        <Reveal direction="up" delay={50}>
          <TheProblem
            onOpenReview={() => setIsReviewOpen(true)}
          />
        </Reveal>

        {/* 03 — SELECTED WORK */}
        <Reveal direction="up" delay={50}>
          <SelectedWork
            onSelectProject={(project) => setSelectedProject(project)}
          />
        </Reveal>

        {/* 04 — WHAT I CAN BUILD FOR YOU */}
        <Reveal direction="up" delay={50}>
          <WhatICanBuild
            onOpenEstimator={handleOpenEstimator}
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        </Reveal>

        {/* 05 — HOW WE WORK */}
        <Reveal direction="up" delay={50}>
          <HowWeWork />
        </Reveal>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <Reveal direction="up" delay={50}>
          <FAQ
            onOpenBooking={() => setIsBookingOpen(true)}
            onOpenReview={() => setIsReviewOpen(true)}
          />
        </Reveal>

        {/* 06 — THE LOW-RISK START */}
        <Reveal direction="up" delay={50}>
          <LowRiskStart
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        </Reveal>

        {/* 07 — FINAL CALL TO ACTION & OPEN SKY FINALE FOOTER */}
        <Reveal direction="up" delay={50}>
          <FinalCTA
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        </Reveal>
      </main>

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <StrategyCallModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

      <EstimatorModal
        isOpen={isEstimatorOpen}
        initialService={estimatorService}
        onClose={() => setIsEstimatorOpen(false)}
        onProceedToBooking={() => setIsBookingOpen(true)}
      />

      <WebsiteReviewModal
        isOpen={isReviewOpen}
        onClose={() => setIsReviewOpen(false)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <Analytics />
    </div>
  );
}
