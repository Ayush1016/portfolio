import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { LiveBadge, ProjectArchitectureDiagram, ProjectShowcaseVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const PROBLEM_SOLUTION_MAP: Record<ProjectItem['id'], { problem: string; solution: string }> = {
  claimai: {
    problem:
      'Health insurance policies and hospital bills are dense, multi-page PDFs and scanned receipts where manual review is slow, error-prone, and lacks transparent policy citations.',
    solution:
      'ClaimAI automates document classification, local ONNX RapidOCR extraction, Hybrid RAG retrieval with page-level citations, deterministic INR reimbursement calculation, and billing anomaly detection inside a single 7-node LangGraph workflow.',
  },
  travelmind: {
    problem:
      'Generic LLM travel planners frequently hallucinate venue names, opening hours, coordinates, or unrealistic schedules without checking live weather, routing, or budgets.',
    solution:
      'TravelMind AI grounds every itinerary in real OpenStreetMap, Open-Meteo, OSRM, Google Maps, and Duffel Sandbox APIs via LangGraph and MCP tool servers — with dynamic replanning, expense splitting, and human-in-the-loop booking approvals.',
  },
  careerpilot: {
    problem:
      'Job seekers juggle disconnected tools to audit resumes, estimate ATS match, verify years of experience, and track roles across India and global markets with mixed currencies.',
    solution:
      'CareerPilot AI unifies PDF/DOCX parsing, date-verified experience calculation, authorized multi-source job feeds, live INR/FX conversion, missing-keyword gap analysis, and interview coaching on a single-origin HTTPS AWS Lambda stack.',
  },
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  const projectIndex = project
    ? PROJECTS.findIndex((item) => item.id === project.id) + 1
    : 0;
  const projectNumber = String(projectIndex).padStart(2, '0');
  const overview = project ? PROBLEM_SOLUTION_MAP[project.id] : null;

  return (
    <AnimatePresence>
      {project && overview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[120] overflow-y-auto bg-[#F6F3FB] dark:bg-[#0B0614] text-[#140B24] dark:text-[#FFFFFF]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          {/* Sticky Full-Screen Case Study Header */}
          <div className="sticky top-0 z-20 border-b pp-border bg-[#F6F3FB]/95 dark:bg-[#0B0614]/95 backdrop-blur-md">
            <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-sm font-medium pp-muted hover:text-[#8B35E8] dark:hover:text-[#B46BFF] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Projects</span>
              </button>

              <div className="flex items-center gap-3">
                <LiveBadge />
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 w-9 inline-flex items-center justify-center rounded-lg border pp-border bg-[#FFFFFF] dark:bg-[#1B1030] hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Spacious Centered Case-Study Body */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14"
          >
            {/* Hero Title Block */}
            <header className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs px-2.5 py-1 rounded bg-[#8B35E8]/15 border border-[#8B35E8]/35 text-[#8B35E8] dark:text-[#B46BFF]">
                  Project {projectNumber}
                </span>
                <span className="font-mono text-xs pp-muted">{project.category}</span>
              </div>

              <div>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
                >
                  {project.name}
                </h2>
                <p className="mt-2 font-display text-lg sm:text-xl italic text-[#8B35E8] dark:text-[#B46BFF]">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-base sm:text-lg leading-relaxed pp-muted max-w-3xl">
                {project.fullDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B35E8] text-white text-sm font-medium hover:bg-[#7A2BD1] transition-colors shadow-lg shadow-[#8B35E8]/25"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border pp-border bg-[#FFFFFF] dark:bg-[#1B1030] text-sm font-medium hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </a>
                {project.swaggerUrl && (
                  <a
                    href={project.swaggerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-mono pp-muted hover:text-[#B46BFF] transition-colors"
                  >
                    {project.id === 'careerpilot' ? 'Health Check' : 'API Docs'}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </header>

            {/* Visual Showcase */}
            <section>
              <ProjectShowcaseVisual projectId={project.id} />
            </section>

            {/* Problem & Solution */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="pp-card rounded-2xl p-6 sm:p-7 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                  Problem Statement
                </div>
                <p className="text-sm sm:text-base leading-relaxed pp-muted">
                  {overview.problem}
                </p>
              </div>
              <div className="pp-card rounded-2xl p-6 sm:p-7 space-y-2.5">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                  Solution
                </div>
                <p className="text-sm sm:text-base leading-relaxed">
                  {overview.solution}
                </p>
              </div>
            </section>

            {/* Architecture Diagram */}
            <section className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                System Architecture
              </h3>
              <ProjectArchitectureDiagram projectId={project.id} />
              <p className="text-xs pp-muted">{project.architectureCaption}</p>
            </section>

            {/* Key Features */}
            <section className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="pp-card rounded-xl p-5 flex items-start gap-3.5">
                    <span className="font-mono text-xs text-[#8B35E8] dark:text-[#B46BFF] mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed">{feat}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Challenges & Solutions */}
            <section className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                Engineering Challenges &amp; Solutions
              </h3>
              <div className="space-y-4">
                {project.challenges.map((item, idx) => (
                  <div key={idx} className="pp-card rounded-2xl p-6 border-l-4 border-l-[#8B35E8]">
                    <h4 className="font-display text-base font-semibold">{item.challenge}</h4>
                    <p className="mt-2 text-sm leading-relaxed pp-muted">{item.solution}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Deployment & Security */}
            <section className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                Deployment &amp; Security
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="pp-card rounded-xl p-5">
                  <div className="font-mono text-[11px] uppercase pp-muted mb-1">Hosting</div>
                  <div className="text-sm">{project.deployment.hosting}</div>
                </div>
                <div className="pp-card rounded-xl p-5">
                  <div className="font-mono text-[11px] uppercase pp-muted mb-1">CI/CD</div>
                  <div className="text-sm">{project.deployment.cicd}</div>
                </div>
                <div className="pp-card rounded-xl p-5">
                  <div className="font-mono text-[11px] uppercase pp-muted mb-1">Database</div>
                  <div className="text-sm">{project.deployment.database}</div>
                </div>
                <div className="pp-card rounded-xl p-5">
                  <div className="font-mono text-[11px] uppercase pp-muted mb-1">Security</div>
                  <div className="text-sm">{project.deployment.security}</div>
                </div>
              </div>
            </section>

            {/* Technology Stack */}
            <section className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border pp-border bg-[#FFFFFF] dark:bg-[#1B1030] px-3 py-1.5 font-mono text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Bottom Navigation */}
            <div className="border-t pp-border pt-8 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 text-sm font-medium pp-muted hover:text-[#B46BFF] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all projects
              </button>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B35E8] text-white text-sm font-medium hover:bg-[#7A2BD1] transition-colors"
              >
                Launch {project.name}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
