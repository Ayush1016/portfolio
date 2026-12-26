import React from 'react';
import {
  ArrowRight,
  Briefcase,
  Cloud,
  Cpu,
  Database,
  FileSearch,
  Globe,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  projectId: ProjectItem['id'];
}

export const LiveBadge: React.FC = () => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-[#16A34A] dark:text-[#4ADE80]">
    <span className="h-2 w-2 rounded-full bg-[#22C55E] dark:bg-[#4ADE80]" />
    LIVE
  </span>
);

/**
 * Dark futuristic purple architectural preview visuals for all three projects.
 * Strictly uses #0B0614, #12091F, #1B1030, #8B35E8, #B46BFF, #FFFFFF, #B9ADC9.
 */
export const ProjectShowcaseVisual: React.FC<ProjectVisualProps> = ({ projectId }) => {
  if (projectId === 'claimai') {
    return (
      <div className="relative pp-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full min-h-[310px] overflow-hidden transition-colors hover:border-[#8B35E8]/80 dark:hover:border-[#B46BFF]/70">
        <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#8B35E8]/15 blur-3xl" />

        <div className="relative flex items-center justify-between border-b pp-border pb-3.5">
          <span className="font-mono text-[11px] uppercase tracking-wider pp-muted">
            Pipeline · Hybrid RAG &amp; OCR
          </span>
          <LiveBadge />
        </div>

        <div className="relative my-5 space-y-2.5">
          {[
            { num: '01', label: 'Document Ingestion & RapidOCR', meta: 'PDF · Scans · Tables' },
            { num: '02', label: '384-d pgvector + FTS (RRF)', meta: 'Hybrid Retrieval', active: true },
            { num: '03', label: '7-Node LangGraph Workflow', meta: 'Validation & Anomaly' },
            { num: '04', label: 'PII-Redacted Citation Q&A', meta: 'Appeal PDF Export' },
          ].map((row) => (
            <div
              key={row.num}
              className={`rounded-lg border px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm ${
                row.active
                  ? 'border-[#8B35E8]/60 bg-[#8B35E8]/15'
                  : 'pp-border bg-[#F6F3FB]/70 dark:bg-[#12091F]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
                  {row.num}
                </span>
                <span className="font-medium truncate">{row.label}</span>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] pp-muted shrink-0">
                {row.meta}
              </span>
            </div>
          ))}
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-2 border-t pp-border pt-3.5 font-mono text-[11px] pp-muted">
          <span>96.15% Recall@1</span>
          <span className="text-[#8B35E8] dark:text-[#B46BFF]">−80.8% QA Latency</span>
          <span>1.37 GB Docker</span>
        </div>
      </div>
    );
  }

  if (projectId === 'travelmind') {
    return (
      <div className="relative pp-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between h-full min-h-[310px] overflow-hidden transition-colors hover:border-[#8B35E8]/80 dark:hover:border-[#B46BFF]/70">
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-[#B46BFF]/15 blur-3xl" />

        <div className="relative flex items-center justify-between border-b pp-border pb-3.5">
          <span className="font-mono text-[11px] uppercase tracking-wider pp-muted">
            Agent Topology · LangGraph &amp; MCP
          </span>
          <LiveBadge />
        </div>

        <div className="relative my-5 space-y-3">
          <div className="rounded-lg border border-[#8B35E8]/60 bg-[#8B35E8]/15 px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#B46BFF]">
                Core Agent Runtime
              </div>
              <div className="font-display text-base font-semibold mt-0.5">
                LangGraph + MCP Tool Servers
              </div>
            </div>
            <Workflow className="w-5 h-5 text-[#B46BFF] shrink-0" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {[
              'Open-Meteo 16d',
              'OSM Nominatim',
              'Overpass API',
              'OSRM Routing',
              'Google Maps',
              'Duffel Flights',
            ].map((api, idx) => (
              <div
                key={api}
                className="rounded-lg border pp-border bg-[#F6F3FB]/70 dark:bg-[#12091F] px-3 py-2 flex items-center justify-between text-xs font-mono"
              >
                <span className="truncate">{api}</span>
                <span className="text-[10px] text-[#8B35E8] dark:text-[#B46BFF] ml-1.5">
                  0{idx + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-2 border-t pp-border pt-3.5 text-xs font-mono pp-muted">
          <span>3 OIDC Workflows</span>
          <span>0 Inbound EC2 Ports</span>
          <span>10 Pytest + E2E</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative pp-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-colors hover:border-[#8B35E8]/80 dark:hover:border-[#B46BFF]/70">
      <div className="pointer-events-none absolute -top-20 left-1/3 h-48 w-64 rounded-full bg-[#8B35E8]/15 blur-3xl" />

      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b pp-border pb-3.5">
        <span className="font-mono text-[11px] uppercase tracking-wider pp-muted">
          Serverless Architecture · Single-Origin HTTPS
        </span>
        <LiveBadge />
      </div>

      <div className="relative my-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { tag: 'EDGE', title: 'API Gateway v2', sub: 'Zero-CORS HTTPS' },
          { tag: 'COMPUTE', title: 'AWS Lambda', sub: 'FastAPI + Mangum + SPA', active: true },
          { tag: 'DATABASE', title: 'Neon PG 18', sub: '21 tables · SSL' },
          { tag: 'MODELS', title: 'OpenRouter LLM', sub: 'LangChain structured' },
          { tag: 'FEEDS', title: '4 + 6 Adapters', sub: 'India · Global · FX' },
        ].map((stage, i) => (
          <div
            key={stage.tag}
            className={`rounded-lg border p-3.5 flex flex-col justify-between ${
              stage.active
                ? 'border-[#8B35E8]/60 bg-[#8B35E8]/15'
                : 'pp-border bg-[#F6F3FB]/70 dark:bg-[#12091F]'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[10px] mb-3">
              <span className="text-[#8B35E8] dark:text-[#B46BFF]">{stage.tag}</span>
              <span className="pp-muted">0{i + 1}</span>
            </div>
            <div>
              <div className="font-display text-sm font-semibold">{stage.title}</div>
              <div className="font-mono text-[11px] pp-muted mt-0.5">{stage.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 border-t pp-border pt-3.5 font-mono text-[11px] pp-muted">
        <span>4 Active + 6 Configurable Feeds</span>
        <span>21 PostgreSQL Tables</span>
        <span className="text-[#8B35E8] dark:text-[#B46BFF]">39 Automated Tests Pass</span>
      </div>
    </div>
  );
};

interface ArchNode {
  title: string;
  subtitle: string;
  accent?: boolean;
  icon: React.ReactNode;
}

const NodeBox: React.FC<ArchNode> = ({ title, subtitle, accent, icon }) => (
  <div
    className={`rounded-lg flex flex-col justify-center border px-3.5 py-2.5 text-left ${
      accent
        ? 'border-[#8B35E8]/60 bg-[#8B35E8]/15'
        : 'pp-border bg-[#FFFFFF] dark:bg-[#1B1030]'
    }`}
  >
    <div className="flex items-center gap-2 text-xs font-semibold">
      <span className={accent ? 'text-[#8B35E8] dark:text-[#B46BFF]' : 'pp-muted'}>
        {icon}
      </span>
      <span className="truncate">{title}</span>
    </div>
    <div className="mt-0.5 text-[11px] font-mono pp-muted truncate">{subtitle}</div>
  </div>
);

export const ProjectArchitectureDiagram: React.FC<ProjectVisualProps> = ({ projectId }) => {
  if (projectId === 'claimai') {
    return (
      <div className="rounded-xl border pp-border pp-surface p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1.2fr] gap-2.5 items-center">
          <NodeBox title="User Browser" subtitle="React 18 · TypeScript" icon={<Globe className="w-3.5 h-3.5" />} />
          <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
          <NodeBox title="Caddy Reverse Proxy" subtitle="EC2 :80 / :443" icon={<ShieldCheck className="w-3.5 h-3.5" />} />
          <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
          <NodeBox title="FastAPI + LangGraph" subtitle="ONNX 384-d · RapidOCR" accent icon={<Workflow className="w-3.5 h-3.5" />} />
        </div>
        <div className="my-2.5 flex justify-center"><div className="h-4 w-px bg-[#8B35E8]/60" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <NodeBox title="PostgreSQL 16 + pgvector" subtitle="Hybrid RRF · FTS + Vector" accent icon={<Database className="w-3.5 h-3.5" />} />
          <NodeBox title="OpenRouter API" subtitle="PII-Redacted LLM Q&A" icon={<Sparkles className="w-3.5 h-3.5" />} />
          <NodeBox title="S3 + GitHub OIDC" subtitle="ECR · SSM · Daily Backups" icon={<Cloud className="w-3.5 h-3.5" />} />
        </div>
      </div>
    );
  }

  if (projectId === 'travelmind') {
    return (
      <div className="rounded-xl border pp-border pp-surface p-4 sm:p-5">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1.2fr] gap-2.5 items-center">
          <NodeBox title="Cloudflare Tunnel" subtitle="HTTPS · 0 Inbound Ports" icon={<ShieldCheck className="w-3.5 h-3.5" />} />
          <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
          <NodeBox title="Loopback Nginx" subtitle="SPA + X-Origin-Verify" icon={<Layers className="w-3.5 h-3.5" />} />
          <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
          <NodeBox title="FastAPI + LangGraph" subtitle="MCP Tool Servers · PDF" accent icon={<Workflow className="w-3.5 h-3.5" />} />
        </div>
        <div className="my-2.5 flex justify-center"><div className="h-4 w-px bg-[#8B35E8]/60" /></div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <NodeBox title="PostgreSQL 16" subtitle="SQLAlchemy 2 · Alembic" accent icon={<Database className="w-3.5 h-3.5" />} />
          <NodeBox title="6 External APIs" subtitle="Open-Meteo · OSM · Duffel" icon={<MapPin className="w-3.5 h-3.5" />} />
          <NodeBox title="ECR · S3 · 3 OIDC CI" subtitle="ARM64 EC2 · Rollback CI" icon={<Cloud className="w-3.5 h-3.5" />} />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border pp-border pp-surface p-4 sm:p-5">
      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1.2fr] gap-2.5 items-center">
        <NodeBox title="Browser (HTTPS)" subtitle="Single-Origin SPA" icon={<Globe className="w-3.5 h-3.5" />} />
        <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
        <NodeBox title="API Gateway v2" subtitle="HTTP API · Zero CORS" icon={<Layers className="w-3.5 h-3.5" />} />
        <ArrowRight className="w-4 h-4 text-[#8B35E8] dark:text-[#B46BFF] mx-auto rotate-90 sm:rotate-0 shrink-0" />
        <NodeBox title="AWS Lambda Container" subtitle="FastAPI + Mangum + SPA" accent icon={<Cpu className="w-3.5 h-3.5" />} />
      </div>
      <div className="my-2.5 flex justify-center"><div className="h-4 w-px bg-[#8B35E8]/60" /></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <NodeBox title="Neon PostgreSQL 18" subtitle="21 Tables · SSL Required" accent icon={<Database className="w-3.5 h-3.5" />} />
        <NodeBox title="OpenRouter + Job APIs" subtitle="4 Active + 6 Adapters · FX" icon={<Briefcase className="w-3.5 h-3.5" />} />
        <NodeBox title="SAM · S3 · CloudWatch" subtitle="GitHub OIDC · 14d Logs" icon={<FileSearch className="w-3.5 h-3.5" />} />
      </div>
    </div>
  );
};
