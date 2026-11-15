import { useState } from 'react';
import { ArrowUpRight, Github, ExternalLink, Sparkles, Layers, CheckCircle2 } from 'lucide-react';
import { Project, PROJECTS } from '../../data/projects';

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
}

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Digital Products', 'Web Apps', 'Brand & Dev', 'Tools'];

  const filteredProjects = activeTab === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeTab);

  return (
    <section id="work" className="scroll-mt-24 md:scroll-mt-28 py-20 md:py-28 px-4 md:px-8 max-w-[1280px] mx-auto">
      {/* Header with text above and 3D cylindrical scroller below */}
      <div className="flex flex-col items-start gap-6 sm:gap-7 mb-10 md:mb-14 w-full min-w-0">
        <div className="space-y-4 max-w-3xl text-left w-full min-w-0">
          <p className="text-xs md:text-sm font-semibold tracking-wider text-[#2F6FAE] uppercase">
            03 — Selected Work
          </p>
          <h2 className="text-[clamp(1.85rem,7vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#232E38]">
            Products I've built. Experiences designed to solve real problems.
          </h2>
          <p className="text-base sm:text-lg text-[#505B65] font-normal leading-relaxed">
            Six projects. Six different challenges. One focus: building useful, polished digital
            experiences that work.
          </p>
        </div>

        {/* White 3D Cylindrical Small Scroller positioned below the text in next line */}
        <div className="w-full max-w-full min-w-0 overflow-x-auto overscroll-x-contain touch-pan-x no-scrollbar py-1">
          <div className="inline-flex items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-white border border-[#E4EDF5] shadow-[0_4px_16px_rgba(35,76,116,0.08),0_1px_3px_rgba(31,45,58,0.04),inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(23,42,61,0.04)] shrink-0">
            {categories.map((category) => {
              const isSelected = activeTab === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveTab(category)}
                  className={`h-8 sm:h-9 px-3 sm:px-4 rounded-full text-xs sm:text-[13px] font-['Plus_Jakarta_Sans',sans-serif] transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#2F6FAE] text-white font-semibold shadow-[0_2px_8px_rgba(47,111,174,0.32),inset_0_1px_0_rgba(255,255,255,0.25)]'
                      : 'text-[#505B65] hover:text-[#232E38] hover:bg-[#F4F8FC] font-medium'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
        {filteredProjects.map((project) => {
          return (
            <article
              key={project.id}
              className={`shell min-w-0 transition-all duration-300 hover:shadow-[0_24px_55px_rgba(31,45,58,0.11)] flex flex-col justify-between ${
                project.accentSkyTint ? 'bg-[#F2F6FA]' : 'bg-[#F4F3F2]'
              }`}
            >
              <div className="shell-inner min-w-0 space-y-5 sm:space-y-6 flex-1 flex flex-col justify-between">
                {/* Visual Interface Preview Card */}
                <div
                  className="relative min-h-[220px] sm:min-h-0 sm:aspect-[1.74] w-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-gradient-to-br from-[#EAF3FC] to-[#D4E5F7] border border-white/60 p-3.5 sm:p-5 flex flex-col justify-between shadow-inner group cursor-pointer"
                  onClick={() => onSelectProject(project)}
                >
                  {/* Mock Window Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E57373]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFB74D]/70" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#81C784]/70" />
                    </div>
                    <span className="text-[0.7rem] sm:text-[0.75rem] font-semibold tracking-wider text-[#2F6FAE] bg-white/80 backdrop-blur-xs px-2.5 py-0.5 sm:py-1 rounded-full uppercase">
                      {project.number} / {project.category}
                    </span>
                  </div>

                  {/* Mock Graphic Specific to Project */}
                  <div className="my-auto text-center px-1 sm:px-4 py-1.5 sm:py-2">
                    <div className="inline-block p-3 sm:p-4 rounded-2xl bg-white/90 shadow-md backdrop-blur-xs max-w-sm mx-auto w-full transition-transform duration-300 group-hover:scale-102">
                      <div className="flex items-center justify-between border-b border-[#EFEEED] pb-1.5 sm:pb-2 mb-1.5 sm:mb-2 text-left">
                        <span className="font-['Manrope',sans-serif] font-bold text-xs sm:text-sm text-[#232E38] tracking-tight">
                          {project.title}
                        </span>
                        <span className="text-[0.65rem] sm:text-xs text-[#2F6FAE] bg-[#EAF3FC] px-2 py-0.5 rounded-full font-medium">
                          Active MVP
                        </span>
                      </div>
                      <p className="text-[0.7rem] sm:text-xs text-[#505B65] text-left italic line-clamp-1">
                        "{project.tagline}"
                      </p>
                      {project.metrics && (
                        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 mt-2 sm:mt-3 pt-1.5 sm:pt-2 border-t border-[#EFEEED] text-left">
                          {project.metrics.map((m, idx) => (
                            <div key={idx} className="text-center min-w-0">
                              <p className="text-[0.6rem] sm:text-[0.65rem] text-[#7D8790] uppercase tracking-wider truncate">
                                {m.label}
                              </p>
                              <p className="text-xs sm:text-xs font-bold text-[#285B8D] truncate">
                                {m.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* View Preview Overlay Tag */}
                  <div className="flex justify-end pt-1">
                    <span className="text-[0.7rem] sm:text-xs font-medium text-[#285B8D] bg-white/90 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-xs flex items-center gap-1 group-hover:bg-[#2F6FAE] group-hover:text-white transition-colors">
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="space-y-4 text-left">
                  <div className="space-y-1">
                    <h3 className="font-['Manrope',sans-serif] font-bold text-xl sm:text-2xl md:text-[1.85rem] text-[#232E38] tracking-[-0.03em] leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-[1rem] italic text-[#3F7EB8] font-medium leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-[#505B65] leading-relaxed">
                    {project.description}
                  </p>

                  {/* Challenge & Approach Structured Cards */}
                  <div className="space-y-2.5 pt-1">
                    <div className="p-3 sm:p-3.5 rounded-2xl bg-[#F9F8F7] border border-[#EFEEED]">
                      <p className="text-xs font-bold text-[#232E38] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2F6FAE]" />
                        The Challenge
                      </p>
                      <p className="text-xs sm:text-sm text-[#505B65] leading-relaxed">
                        {project.challenge}
                      </p>
                    </div>

                    <div className="p-3 sm:p-3.5 rounded-2xl bg-[#F4F8FC] border border-[#D4E5F7]/60">
                      <p className="text-xs font-bold text-[#285B8D] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2F6FAE]" />
                        The Approach
                      </p>
                      <p className="text-xs sm:text-sm text-[#505B65] leading-relaxed">
                        {project.approach}
                      </p>
                    </div>
                  </div>

                  {/* Focus Chips */}
                  <div className="pt-1">
                    <p className="text-xs font-semibold text-[#7D8790] uppercase tracking-wider mb-2">
                      The Focus
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {project.focus.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 sm:px-3 py-1 rounded-full bg-[#EFEEED] text-[#29333D] text-[0.7rem] sm:text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions Row */}
                <div className="pt-3 sm:pt-4 border-t border-[#EFEEED] flex flex-wrap items-center gap-2.5 sm:gap-3">
                  {project.id === 'customai' || project.id === 'openqr' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="btn-pill btn-primary flex-1 sm:flex-none h-9 sm:h-11 md:h-12 px-3.5 sm:px-5 md:px-6 text-xs sm:text-sm font-semibold shadow-xs"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <a
                        href={project.sourceCodeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-pill btn-secondary flex-1 sm:flex-none h-9 sm:h-11 md:h-12 px-3 sm:px-4 md:px-5 text-xs sm:text-sm font-semibold border border-[#EFEEED]"
                      >
                        <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        <span>Source Code</span>
                        <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7D8790]" />
                      </a>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="btn-pill btn-primary w-full sm:w-auto h-9 sm:h-11 md:h-12 px-4 sm:px-6 md:px-7 text-xs sm:text-sm font-semibold shadow-xs"
                    >
                      <span>Explore {project.title}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
