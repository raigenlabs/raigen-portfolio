import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck, Zap } from 'lucide-react';
import {
  SERVICE_OPTIONS,
  AVAILABLE_ADDONS,
  calculateProjectEstimate,
  ServiceType,
  DeliverySpeed
} from '../../utils/estimator';

interface WhatICanBuildProps {
  onOpenEstimator: (serviceType?: ServiceType) => void;
  onOpenBooking: () => void;
}

export function WhatICanBuild({ onOpenEstimator, onOpenBooking }: WhatICanBuildProps) {
  const [selectedService, setSelectedService] = useState<ServiceType>('landing-page');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(['conversion-audit']);
  const [speed, setSpeed] = useState<DeliverySpeed>('standard');

  const estimate = calculateProjectEstimate(selectedService, selectedAddOns, speed);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const servicesList: ServiceType[] = [
    'landing-page',
    'frontend-dev',
    'mvp-interface',
    'website-improvement'
  ];

  return (
    <section id="services" className="scroll-mt-24 md:scroll-mt-28 py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="space-y-4 max-w-2xl text-left mb-12 md:mb-16">
        <p className="text-xs md:text-sm font-semibold tracking-wider text-[#2F6FAE] uppercase">
          04 — What I Can Build For You
        </p>
        <h2 className="text-[2.2rem] sm:text-[2.75rem] md:text-[3.25rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
          Small, focused engagements. Clear deliverables.
        </h2>
        <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
          No vague retainers or runaway scope. Every engagement has fixed deliverables, transparent
          timelines, and dedicated focus.
        </p>
      </div>

      {/* 4 Core Offerings Grid (at most 2 cards per row on any screen width) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12">
        {servicesList.map((svcKey) => {
          const svc = SERVICE_OPTIONS[svcKey];
          const isSelected = selectedService === svcKey;

          return (
            <div
              key={svcKey}
              onClick={() => setSelectedService(svcKey)}
              className={`shell min-w-0 transition-all duration-300 cursor-pointer text-left flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#EAF3FC] ring-2 ring-[#2F6FAE] shadow-[0_16px_40px_rgba(47,111,174,0.15)]'
                  : 'hover:shadow-[0_12px_30px_rgba(31,45,58,0.08)]'
              }`}
            >
              <div className="shell-inner min-w-0 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#2F6FAE] tracking-wider uppercase">
                    {svc.badge}
                  </span>
                  <h3 className="text-xl font-semibold text-[#232E38] leading-tight">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#505B65] leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFEEED] space-y-2">
                  <p className="text-xs font-semibold text-[#7D8790] uppercase tracking-wider">
                    Included:
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#29333D]">
                    {svc.deliverables.slice(0, 3).map((d, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F6FAE] shrink-0" />
                        <span className="truncate">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Scope & Pricing Breakdown Shell */}
      <div className="shell bg-[#F4F3F2] p-3.5 sm:p-8 md:p-10 mb-8">
        <div className="shell-inner p-4 sm:p-8 md:p-10 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EFEEED]">
            <div>
              <span className="text-xs font-semibold text-[#2F6FAE] uppercase tracking-wider">
                Live Engagement Estimator
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#232E38]">
                {estimate.service.title}
              </h3>
            </div>

            {/* Delivery Speed Toggle */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 p-1 bg-[#F4F3F2] rounded-full self-start md:self-auto max-w-full">
              <button
                type="button"
                onClick={() => setSpeed('standard')}
                className={`h-9 px-3 sm:px-4 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  speed === 'standard'
                    ? 'bg-white text-[#232E38] shadow-xs'
                    : 'text-[#505B65] hover:text-[#232E38]'
                }`}
              >
                Standard Pace
              </button>
              <button
                type="button"
                onClick={() => setSpeed('fast-track')}
                className={`h-9 px-3 sm:px-4 rounded-full text-xs font-semibold flex items-center gap-1 transition-all whitespace-nowrap ${
                  speed === 'fast-track'
                    ? 'bg-[#2F6FAE] text-white shadow-xs'
                    : 'text-[#505B65] hover:text-[#232E38]'
                }`}
              >
                <Zap className="w-3 h-3" />
                <span>Fast-Track</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Deliverables List */}
            <div className="lg:col-span-2 min-w-0 space-y-6">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[#232E38] uppercase tracking-wider">
                  Guaranteed Scope & Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {estimate.service.deliverables.map((deliv, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-2xl bg-[#F9F8F7] border border-[#EFEEED] flex items-center gap-2.5 text-sm text-[#232E38]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2F6FAE] shrink-0" />
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optional Add-ons */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-semibold text-[#232E38] uppercase tracking-wider">
                  Optional Refinement Add-ons
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AVAILABLE_ADDONS.map((addon) => {
                    const isChecked = selectedAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddOn(addon.id)}
                        className={`p-3 rounded-2xl border text-left flex items-center justify-between gap-2 min-w-0 text-xs transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-[#EAF3FC] border-[#B5D2F0] text-[#285B8D] font-medium'
                            : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                        }`}
                      >
                        <span className="min-w-0">{addon.name}</span>
                        <span className="font-semibold shrink-0">+${addon.price}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Scope Summary Box */}
            <div className="p-5 sm:p-6 rounded-[28px] bg-[#F4F8FC] border border-[#D4E5F7]/80 flex flex-col justify-between space-y-6 text-left min-w-0">
              <div className="space-y-4">
                <span className="text-xs font-semibold text-[#285B8D] uppercase tracking-wider">
                  Estimated Investment
                </span>
                <div>
                  <p className="text-4xl sm:text-5xl font-bold text-[#232E38] tracking-tight">
                    ${estimate.totalPrice.toLocaleString()}
                  </p>
                  <p className="text-xs text-[#505B65] mt-1">Fixed price quote · No surprise fees</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#D4E5F7]">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#505B65]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#2F6FAE] shrink-0" />
                      Estimated Timeline:
                    </span>
                    <span className="font-semibold text-[#232E38]">
                      {estimate.deliveryDays} business days (~{estimate.totalWeeks} wks)
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[#505B65]">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2F6FAE] shrink-0" />
                      Code Ownership:
                    </span>
                    <span className="font-semibold text-[#232E38]">100% Full IP Handover</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="btn-pill btn-primary w-full h-10 sm:h-12 md:h-13 text-xs sm:text-sm md:text-[1rem] font-semibold shadow-sm hover:shadow-md justify-center"
                >
                  <span>Discuss This Scope</span>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </button>

                <p className="text-[0.72rem] text-center text-[#7D8790]">
                  Every project starts with a defined scope, timeline, and deliverables.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Standard Callout as requested */}
      <div className="text-center space-y-4">
        <p className="text-base sm:text-lg font-semibold text-[#232E38]">
          Every project starts with a defined scope, timeline, and deliverables.
        </p>
        <button
          type="button"
          onClick={() => onOpenEstimator(selectedService)}
          className="btn-pill btn-primary w-full sm:w-auto h-10 sm:h-12 md:h-14 px-5 sm:px-8 md:px-9 text-xs sm:text-sm md:text-[1.05rem] font-semibold shadow-sm hover:shadow-md transition-transform hover:-translate-y-0.5 justify-center"
        >
          <span>Get a Project Estimate</span>
          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </section>
  );
}
