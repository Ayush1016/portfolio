import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, Workflow, Cpu } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { LiveBadge } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

const ProjectThumbnail: React.FC<{ projectId: ProjectItem['id'] }> = ({ projectId }) => {
  if (projectId === 'claimai') {
    return (
      <div className="relative h-full w-full bg-[#12091F] p-5 flex flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#8B35E8]/25 blur-2xl" />
        <div className="relative flex items-center gap-1.5 text-[11px] font-mono text-[#B46BFF]">
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span>Hybrid RAG · RapidOCR</span>
        </div>
        <div className="relative space-y-2 my-3">
          {['Policy & Bill OCR', 'Vector + FTS Fusion', '7-Node LangGraph'].map((step, i) => (
            <div
              key={step}
              className={`rounded-md border px-3 py-1.5 text-[11px] font-mono flex items-center justify-between gap-2 ${
                i === 1
                  ? 'border-[#8B35E8]/70 bg-[#8B35E8]/20 text-white'
                  : 'border-[#2D1B4D] bg-[#1B1030]/90 text-[#B9ADC9]'
              }`}
            >
              <span className="truncate">{step}</span>
              <span className="text-[#B46BFF] shrink-0">0{i + 1}</span>
            </div>
          ))}
        </div>
        <div className="relative text-[10px] font-mono text-[#B9ADC9]/80 flex items-center justify-between gap-2">
          <span>pgvector · FastAPI</span>
          <span>AWS EC2</span>
        </div>
      </div>
    );
  }

  if (projectId === 'travelmind') {
    return (
      <div className="relative h-full w-full bg-[#12091F] p-5 flex flex-col justify-between overflow-hidden">
        <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[#B46BFF]/25 blur-2xl" />
        <div className="relative flex items-center gap-1.5 text-[11px] font-mono text-[#B46BFF]">
          <Workflow className="w-3.5 h-3.5 shrink-0" />
          <span>LangGraph · MCP Tools</span>
        </div>
        <div className="relative grid grid-cols-2 gap-2 my-3">
          {['Open-Meteo', 'OSM Maps', 'OSRM Routing', 'Duffel API'].map((api) => (
            <div
              key={api}
              className="rounded-md border border-[#2D1B4D] bg-[#1B1030]/90 px-2.5 py-2 text-[11px] font-mono text-[#FFFFFF] text-center truncate"
            >
              {api}
            </div>
          ))}
        </div>
        <div className="relative text-[10px] font-mono text-[#B9ADC9]/80 flex items-center justify-between gap-2">
          <span>FastAPI · PostgreSQL</span>
          <span>AWS EC2</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#12091F] p-5 flex flex-col justify-between overflow-hidden">
      <div className="pointer-events-none absolute -top-10 left-1/3 h-36 w-40 rounded-full bg-[#8B35E8]/25 blur-2xl" />
      <div className="relative flex items-center gap-1.5 text-[11px] font-mono text-[#B46BFF]">
        <Cpu className="w-3.5 h-3.5 shrink-0" />
        <span>Serverless AI · OpenRouter</span>
      </div>
      <div className="relative flex items-center justify-between gap-2 my-3">
        {['API GW', 'Lambda', 'Neon PG'].map((node, i) => (
          <div
            key={node}
            className={`flex-1 rounded-md border px-2 py-2.5 text-center text-[11px] font-mono truncate ${
              i === 1
                ? 'border-[#8B35E8]/70 bg-[#8B35E8]/20 text-white'
                : 'border-[#2D1B4D] bg-[#1B1030]/90 text-[#B9ADC9]'
            }`}
          >
            {node}
          </div>
        ))}
      </div>
      <div className="relative text-[10px] font-mono text-[#B9ADC9]/80 flex items-center justify-between gap-2">
        <span>React · FastAPI</span>
        <span>AWS Lambda</span>
      </div>
    </div>
  );
};

/**
 * Single shared ProjectCard component for all three projects.
 * Dedicated non-overlapping header strip keeps number, category, and LIVE badge
 * cleanly separated on every viewport size.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 4, rotateY: x * 4 });
  };

  const handleMouseLeave = () => setTilt({ rotateX: 0, rotateY: 0 });

  const numberLabel = String(index + 1).padStart(2, '0');
  const shortCategory = project.category.split('·')[0].trim();

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{ transformPerspective: 900 }}
      data-cursor="card"
      className="pp-card rounded-2xl overflow-hidden flex flex-col h-full group hover:border-[#8B35E8]/80 dark:hover:border-[#B46BFF]/75 transition-colors hover:pp-glow"
    >
      {/* Dedicated Non-Overlapping Card Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b pp-border bg-[#EFEAF7]/75 dark:bg-[#12091F]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#8B35E8]/15 border border-[#8B35E8]/35 text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
            {numberLabel}
          </span>
          <span className="font-mono text-[11px] pp-muted truncate">
            {shortCategory}
          </span>
        </div>
        <div className="shrink-0">
          <LiveBadge />
        </div>
      </div>

      {/* Clean Preview Area — Zero Floating Corner Overlays */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="h-48 w-full border-b pp-border text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B35E8] overflow-hidden"
        aria-label={`Open case study for ${project.name}`}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <ProjectThumbnail projectId={project.id} />
        </div>
      </button>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-xl font-semibold tracking-tight group-hover:text-[#8B35E8] dark:group-hover:text-[#B46BFF] transition-colors">
              {project.name}
            </h3>
            <p className="text-xs font-medium text-[#8B35E8] dark:text-[#B46BFF] mt-0.5 italic">
              {project.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="h-8 w-8 shrink-0 rounded-lg border pp-border inline-flex items-center justify-center pp-muted hover:text-[#B46BFF] hover:border-[#8B35E8] transition-colors"
            aria-label={`Open ${project.name} case study`}
            title="View Case Study"
          >
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed pp-muted line-clamp-3">
          {project.summary}
        </p>

        {/* Technology Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.topStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-2 py-0.5 font-mono text-[10px] pp-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-auto pt-5">
          <div className="border-t pp-border pt-4 flex items-center gap-2.5">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-3 py-2 text-xs font-medium hover:border-[#8B35E8] dark:hover:border-[#B46BFF] hover:text-[#8B35E8] dark:hover:text-[#B46BFF] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#8B35E8] px-3 py-2 text-xs font-medium text-white hover:bg-[#7A2BD1] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
