import { useState, useEffect } from 'react';
import { X, CheckCircle2, Clock, ShieldCheck, Zap, ArrowRight, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import {
  SERVICE_OPTIONS,
  AVAILABLE_ADDONS,
  calculateProjectEstimate,
  ServiceType,
  DeliverySpeed
} from '../../utils/estimator';

interface EstimatorModalProps {
  isOpen: boolean;
  initialService?: ServiceType;
  onClose: () => void;
  onProceedToBooking: () => void;
}

export function EstimatorModal({
  isOpen,
  initialService = 'landing-page',
  onClose,
  onProceedToBooking
}: EstimatorModalProps) {
  const [service, setService] = useState<ServiceType>(initialService);
  const [addOns, setAddOns] = useState<string[]>(['conversion-audit']);
  const [speed, setSpeed] = useState<DeliverySpeed>('standard');

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const estimate = calculateProjectEstimate(service, addOns, speed);

  const toggleAddOn = (id: string) => {
    setAddOns(prev =>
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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimator-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-[#172A3D]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl max-h-[min(90vh,760px)] flex flex-col bg-[#FBFAF9] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header — clean warm off-white, no blue banner */}
        <div className="p-5 sm:p-6 pb-4 bg-[#FBFAF9] border-b border-[#EFEEED] flex items-start justify-between shrink-0">
          <div className="space-y-1 text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EAF3FC] text-[#285B8D] text-xs font-semibold">
              <Calculator className="w-3.5 h-3.5 text-[#2F6FAE]" />
              <span>Transparent Project Scope Calculator</span>
            </div>
            <h2 id="estimator-title" className="text-xl sm:text-2xl font-bold text-[#232E38] tracking-[-0.02em]">
              Project Scope & Investment Estimate
            </h2>
            <p className="text-xs sm:text-sm text-[#505B65]">
              Define scope, timeline, and deliverables with no surprise add-ons
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#29333D] hover:bg-[#F4F3F2] flex items-center justify-center shadow-xs border border-[#EFEEED] transition-colors shrink-0 ml-3"
            aria-label="Close estimator modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Body — contained and smooth scrolling */}
        <div className="p-5 sm:p-6 space-y-6 text-left flex-1 overflow-y-auto overscroll-contain">
          {/* Service Picker */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
              1. Select Primary Engagement Focus
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {servicesList.map((s) => {
                const opt = SERVICE_OPTIONS[s];
                const isSelected = service === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setService(s)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-[#EAF3FC] border-[#2F6FAE] text-[#285B8D]'
                        : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#232E38]">{opt.badge}</p>
                    <p className="text-xs font-medium text-[#285B8D]">{opt.title}</p>
                    <p className="text-[0.7rem] text-[#7D8790] mt-1">Starting at ${opt.basePrice}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add-ons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
              2. Optional Performance & Architecture Add-ons
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AVAILABLE_ADDONS.map((a) => {
                const checked = addOns.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => toggleAddOn(a.id)}
                    className={`p-3 rounded-2xl text-left border transition-all flex items-center justify-between text-xs ${
                      checked
                        ? 'bg-[#EAF3FC] border-[#2F6FAE] text-[#285B8D] font-medium'
                        : 'bg-white border-[#EFEEED] text-[#505B65] hover:bg-[#F9F8F7]'
                    }`}
                  >
                    <span>{a.name}</span>
                    <span className="font-semibold">+${a.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Speed Toggle */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
              3. Delivery Pace
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSpeed('standard')}
                className={`flex-1 p-3 rounded-2xl border text-center text-xs transition-all ${
                  speed === 'standard'
                    ? 'bg-white border-[#2F6FAE] text-[#232E38] font-bold shadow-xs'
                    : 'bg-[#F4F3F2] border-transparent text-[#7D8790]'
                }`}
              >
                Standard Pace (Regular schedule)
              </button>
              <button
                type="button"
                onClick={() => setSpeed('fast-track')}
                className={`flex-1 p-3 rounded-2xl border text-center text-xs transition-all flex items-center justify-center gap-1.5 ${
                  speed === 'fast-track'
                    ? 'bg-[#2F6FAE] border-[#2F6FAE] text-white font-bold shadow-xs'
                    : 'bg-[#F4F3F2] border-transparent text-[#7D8790]'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Fast-Track Sprint (+25%)</span>
              </button>
            </div>
          </div>

          {/* Breakdown summary */}
          <div className="p-5 rounded-[28px] bg-[#EAF3FC] border border-[#B5D2F0] space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[#285B8D] uppercase font-semibold">Estimated Fixed Quote</p>
                <p className="text-3xl font-bold text-[#232E38]">
                  ${estimate.totalPrice.toLocaleString()}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-[#285B8D] uppercase font-semibold">Target Timeline</p>
                <p className="text-lg font-bold text-[#232E38]">
                  {estimate.deliveryDays} Days (~{estimate.totalWeeks} wks)
                </p>
              </div>
            </div>

            <p className="text-xs text-[#505B65]">
              Includes comprehensive Next.js / TypeScript code, responsive testing, Figma execution, and full Git repository handover.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-white border-t border-[#EFEEED] flex items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-pill btn-secondary h-10 sm:h-12 px-4 sm:px-5 text-xs sm:text-sm"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onProceedToBooking();
            }}
            className="btn-pill btn-primary h-10 sm:h-12 px-4 sm:px-7 text-xs sm:text-sm font-semibold shadow-sm"
          >
            <span>Lock In This Scope</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
