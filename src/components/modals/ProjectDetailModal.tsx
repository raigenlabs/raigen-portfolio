import { useState, useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle2, ArrowRight, Sparkles, QrCode, Bot, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../../data/projects';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenBooking: () => void;
}

export function ProjectDetailModal({ project, onClose, onOpenBooking }: ProjectDetailModalProps) {
  // Mini interactive state for CustomAI simulation
  const [selectedAIModel, setSelectedAIModel] = useState('Gemini 2.5 Pro');
  const [promptInput, setPromptInput] = useState('Design a high-conversion SaaS hero section');
  const [aiOutput, setAiOutput] = useState<string | null>(null);

  // Mini interactive state for OpenQR simulation
  const [qrText, setQrText] = useState('https://raigenstudios.com');
  const [qrColor, setQrColor] = useState('#2F6FAE');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const handleSimulateAI = (e: React.FormEvent) => {
    e.preventDefault();
    setAiOutput(
      `[${selectedAIModel} Response Stream]: Analyzed "${promptInput}". Recommendation: Emphasize primary value proposition in top 3 seconds, utilize warm off-white surface (#FBFAF9) paired with sky-blue CTA (#2F6FAE), and remove low-intent friction buttons.`
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-hidden bg-[#172A3D]/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-3xl max-h-[min(90vh,780px)] flex flex-col bg-[#FBFAF9] rounded-[28px] sm:rounded-[36px] shadow-2xl border border-white/80 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar — clean warm off-white, no blue banner */}
        <div className="p-5 sm:p-6 pb-4 bg-[#FBFAF9] border-b border-[#EFEEED] flex items-start justify-between shrink-0">
          <div className="space-y-1 text-left">
            <span className="text-xs font-bold text-[#285B8D] tracking-wider uppercase bg-[#EAF3FC] px-2.5 py-0.5 rounded-full inline-block">
              {project.number} / {project.category}
            </span>
            <h2 id="modal-title" className="font-['Manrope',sans-serif] text-xl sm:text-2xl font-bold text-[#232E38] tracking-[-0.03em]">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#3F7EB8] font-semibold italic">
              {project.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#29333D] hover:bg-[#F4F3F2] flex items-center justify-center shadow-xs border border-[#EFEEED] transition-colors shrink-0 ml-3"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Modal Body — contained with smooth scrolling */}
        <div className="p-5 sm:p-6 space-y-6 flex-1 overflow-y-auto overscroll-contain text-left">
          {/* Description */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-[#7D8790] uppercase tracking-wider">
              Project Overview
            </h3>
            <p className="text-base text-[#29333D] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Interactive Simulation Panel for CustomAI & OpenQR */}
          {project.id === 'customai' && (
            <div className="p-6 rounded-[28px] bg-white border border-[#D4E5F7] shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#285B8D]">
                <Bot className="w-4 h-4 text-[#2F6FAE]" />
                <span>Interactive Live Preview: Multi-Provider Router</span>
              </div>
              <form onSubmit={handleSimulateAI} className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {['Gemini 2.5 Pro', 'Claude 3.7 Sonnet', 'GPT-4o', 'Llama 3.3'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setSelectedAIModel(m)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        selectedAIModel === m
                          ? 'bg-[#2F6FAE] text-white shadow-xs'
                          : 'bg-[#F4F8FC] text-[#505B65] hover:bg-[#EAF3FC]'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                    placeholder="Enter prompt..."
                    className="flex-1 h-11 px-4 rounded-full bg-[#FBFAF9] border border-[#EFEEED] text-sm focus:outline-none focus:ring-2 focus:ring-[#2F6FAE]"
                  />
                  <button
                    type="submit"
                    className="btn-pill btn-primary h-9 sm:h-11 px-4 sm:px-5 text-xs font-semibold"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Send</span>
                  </button>
                </div>
              </form>

              {aiOutput && (
                <div className="p-3.5 rounded-2xl bg-[#F4F8FC] border border-[#D4E5F7] text-xs text-[#285B8D] leading-relaxed font-mono">
                  {aiOutput}
                </div>
              )}
            </div>
          )}

          {project.id === 'openqr' && (
            <div className="p-6 rounded-[28px] bg-white border border-[#D4E5F7] shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#285B8D]">
                <QrCode className="w-4 h-4 text-[#2F6FAE]" />
                <span>Interactive Live Preview: Private QR Generator</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-[#7D8790]">Target URL / Text:</label>
                    <input
                      type="text"
                      value={qrText}
                      onChange={(e) => setQrText(e.target.value)}
                      className="w-full h-10 px-3 rounded-full bg-[#FBFAF9] border border-[#EFEEED] text-xs focus:ring-2 focus:ring-[#2F6FAE]"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#7D8790]">Color Tint:</span>
                    {['#2F6FAE', '#232E38', '#3F7EB8'].map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setQrColor(col)}
                        style={{ backgroundColor: col }}
                        className={`w-6 h-6 rounded-full transition-transform ${
                          qrColor === col ? 'scale-120 ring-2 ring-offset-2 ring-[#2F6FAE]' : ''
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Rendered SVG QR mock */}
                <div className="flex flex-col items-center justify-center p-4 bg-[#FBFAF9] rounded-2xl border border-[#EFEEED]">
                  <svg className="w-28 h-28" viewBox="0 0 100 100" fill={qrColor}>
                    <rect x="10" y="10" width="25" height="25" rx="4" />
                    <rect x="65" y="10" width="25" height="25" rx="4" />
                    <rect x="10" y="65" width="25" height="25" rx="4" />
                    <rect x="15" y="15" width="15" height="15" fill="#FFFFFF" rx="2" />
                    <rect x="70" y="15" width="15" height="15" fill="#FFFFFF" rx="2" />
                    <rect x="15" y="70" width="15" height="15" fill="#FFFFFF" rx="2" />
                    <rect x="18" y="18" width="9" height="9" rx="1" />
                    <rect x="73" y="18" width="9" height="9" rx="1" />
                    <rect x="18" y="73" width="9" height="9" rx="1" />
                    <rect x="42" y="15" width="6" height="18" rx="1" />
                    <rect x="42" y="42" width="16" height="16" rx="2" />
                    <rect x="65" y="65" width="10" height="20" rx="1" />
                    <rect x="80" y="75" width="10" height="10" rx="1" />
                  </svg>
                  <span className="text-[0.7rem] text-[#7D8790] mt-2 font-mono truncate max-w-[160px]">
                    {qrText}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Structured Challenge & Approach */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-[#EFEEED] space-y-2">
              <span className="text-xs font-bold text-[#232E38] uppercase tracking-wider block">
                The Challenge
              </span>
              <p className="text-sm text-[#505B65] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#F4F8FC] border border-[#D4E5F7] space-y-2">
              <span className="text-xs font-bold text-[#285B8D] uppercase tracking-wider block">
                The Approach
              </span>
              <p className="text-sm text-[#505B65] leading-relaxed">
                {project.approach}
              </p>
            </div>
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="p-5 rounded-2xl bg-[#F4F3F2] space-y-3">
              <h4 className="text-xs font-bold text-[#7D8790] uppercase tracking-wider">
                Key Performance Metrics
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {project.metrics.map((m, i) => (
                  <div key={i} className="text-center p-3 rounded-xl bg-white shadow-xs">
                    <p className="text-xs text-[#7D8790]">{m.label}</p>
                    <p className="text-base sm:text-lg font-bold text-[#2F6FAE]">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Focus Tags */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#7D8790] uppercase tracking-wider">
              Core Architectural Focus
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.focus.map((f, i) => (
                <span
                  key={i}
                  className="px-3.5 py-1.5 rounded-full bg-[#EAF3FC] text-[#285B8D] text-xs font-semibold"
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer CTAs */}
        <div className="p-4 sm:p-6 bg-white border-t border-[#EFEEED] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="btn-pill btn-primary h-10 sm:h-12 px-4 sm:px-6 text-xs sm:text-sm font-semibold shadow-sm"
          >
            <span>Discuss A Similar Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            {project.sourceCodeUrl && (
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-pill btn-secondary h-10 sm:h-12 px-3.5 sm:px-5 text-xs sm:text-sm font-semibold border border-[#EFEEED]"
              >
                <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>GitHub</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              className="btn-pill btn-secondary h-10 sm:h-12 px-3.5 sm:px-5 text-xs sm:text-sm font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
