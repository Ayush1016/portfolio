import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  MapPin,
  Server,
  Workflow,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PERSONAL_INFO,
  PROJECTS,
  ProjectItem,
  SKILL_CATEGORIES,
} from './data/portfolio';
import { Navbar } from './components/Navbar';
import { HeroVisual } from './components/HeroVisual';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { PointerCursor } from './components/PointerCursor';
import { MagneticWrapper } from './components/MagneticButton';

const SKILL_ICON_MAP: Record<string, React.ReactNode> = {
  'Generative AI & LLMs': <BrainCircuit className="w-4 h-4" />,
  'RAG & Agentic AI': <Workflow className="w-4 h-4" />,
  Programming: <Code2 className="w-4 h-4" />,
  'Backend Engineering': <Server className="w-4 h-4" />,
  'Cloud & DevOps': <Cloud className="w-4 h-4" />,
  'Databases & Infrastructure': <Database className="w-4 h-4" />,
};

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'dark';
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme-v5', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-[#F6F3FB] dark:bg-[#0B0614] text-[#140B24] dark:text-[#FFFFFF] transition-colors duration-200">
      <PointerCursor />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        {/* ───────── HERO ───────── */}
        <section id="home" className="relative pt-32 pb-20 sm:pt-36 sm:pb-24 px-5 sm:px-8 overflow-hidden">
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[380px] w-[760px] rounded-full bg-[#8B35E8]/15 dark:bg-[#8B35E8]/22 blur-[120px]" />

          <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                Hello, I&apos;m
              </p>

              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="mt-1.5 font-display text-lg sm:text-xl font-medium italic bg-gradient-to-r from-[#8B35E8] to-[#B46BFF] bg-clip-text text-transparent">
                  {PERSONAL_INFO.role}
                </p>
              </div>

              <p className="text-base leading-relaxed pp-muted max-w-xl">
                {PERSONAL_INFO.tagline}
              </p>

              <p className="text-xs font-mono pp-muted flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8B35E8] dark:text-[#B46BFF]" />
                {PERSONAL_INFO.location}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <MagneticWrapper>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B35E8] text-white text-sm font-medium hover:bg-[#7A2BD1] transition-colors shadow-lg shadow-[#8B35E8]/25"
                  >
                    View Projects
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href={PERSONAL_INFO.resumePath}
                    download={PERSONAL_INFO.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border pp-border bg-[#FFFFFF] dark:bg-[#1B1030] text-sm font-medium hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Resume
                  </a>
                </MagneticWrapper>
              </div>

              <div className="flex items-center gap-5 pt-3 text-xs font-mono uppercase tracking-wider pp-muted">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pp-link hover:text-[#B46BFF] transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 pp-link hover:text-[#B46BFF] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href="#contact"
                  className="pp-link hover:text-[#B46BFF] transition-colors"
                >
                  Contact
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </section>

        {/* ───────── ABOUT (EDITORIAL TWO-COLUMN) ───────── */}
        <section id="about" className="py-20 sm:py-24 border-t pp-border pp-surface">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-3">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                01 / About
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-snug">
                Building AI systems engineered for{' '}
                <span className="italic text-[#8B35E8] dark:text-[#B46BFF]">production</span>
                , not prototypes.
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-base leading-relaxed">{ABOUT_PARAGRAPHS[0]}</p>
              <p className="text-base leading-relaxed pp-muted">{ABOUT_PARAGRAPHS[1]}</p>

              <div className="pp-card rounded-2xl p-5 flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-[#8B35E8]/15 border border-[#8B35E8]/30 flex items-center justify-center text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B35E8] dark:text-[#B46BFF]">
                      Education
                    </span>
                    <span className="font-mono text-[11px] pp-muted">{EDUCATION.period}</span>
                  </div>
                  <div className="font-display text-base font-semibold mt-0.5">
                    {EDUCATION.degree}
                  </div>
                  <div className="text-sm pp-muted">
                    {EDUCATION.institution} · {EDUCATION.location}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ───────── EXPERIENCE (ELEGANT VERTICAL TIMELINE) ───────── */}
        <section id="experience" className="py-20 sm:py-24 border-t pp-border">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                02 / Experience
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Work History
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="relative pl-8 border-l-2 border-[#8B35E8]/40 space-y-8">
                {EXPERIENCE.map((exp) => (
                  <motion.div
                    key={exp.company}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4 }}
                    className="relative pp-card rounded-2xl p-6 sm:p-7"
                  >
                    <span className="absolute -left-[41px] top-7 h-3.5 w-3.5 rounded-full bg-[#8B35E8] ring-4 ring-[#F6F3FB] dark:ring-[#0B0614] shadow-[0_0_12px_#8B35E8]" />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#8B35E8]/15 border border-[#8B35E8]/30 px-3 py-0.5 font-mono text-[11px] text-[#8B35E8] dark:text-[#B46BFF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B46BFF]" />
                        {exp.period}
                      </span>
                      <span className="font-mono text-xs pp-muted">{exp.location}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold">{exp.role}</h3>
                    <p className="text-sm pp-muted mt-0.5">
                      <span className="text-[#140B24] dark:text-[#FFFFFF] font-medium">
                        {exp.company}
                      </span>{' '}
                      · <span className="italic">{exp.project}</span>
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B46BFF] mt-2 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-4 border-t pp-border flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-2.5 py-0.5 font-mono text-[11px] pp-muted"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── PROJECTS (ONE SHARED ProjectCard TEMPLATE FOR ALL 3) ───────── */}
        <section id="projects" className="py-20 sm:py-24 border-t pp-border pp-surface">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                03 / Selected Work
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Featured Gen AI Projects
              </h2>
              <p className="text-sm sm:text-base pp-muted leading-relaxed">
                Three full-stack AI applications deployed live on AWS with automated CI/CD.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ───────── SKILLS (GROUPED INTERACTIVE BENTO CARDS) ───────── */}
        <section id="skills" className="py-20 sm:py-24 border-t pp-border">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-12 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                04 / Capabilities
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Technical Stack
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SKILL_CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="pp-card rounded-2xl p-6 flex flex-col hover:border-[#8B35E8]/70 dark:hover:border-[#B46BFF]/60 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="h-8 w-8 rounded-lg bg-[#8B35E8]/15 border border-[#8B35E8]/30 flex items-center justify-center text-[#8B35E8] dark:text-[#B46BFF]">
                        {SKILL_ICON_MAP[category.title] ?? <Code2 className="w-4 h-4" />}
                      </span>
                      <h3 className="font-display text-base font-semibold">{category.title}</h3>
                    </div>
                    <span className="font-mono text-[10px] pp-muted">0{idx + 1}</span>
                  </div>

                  <p className="text-xs pp-muted mb-4 leading-relaxed">{category.description}</p>

                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border pp-border bg-[#F6F3FB] dark:bg-[#12091F] px-2.5 py-1 font-mono text-[11px] hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── CERTIFICATIONS (COMPACT PREMIUM CREDENTIAL CARDS) ───────── */}
        <section id="certifications" className="py-20 sm:py-24 border-t pp-border">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-10 space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8B35E8] dark:text-[#B46BFF]">
                05 / Credentials
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
                Certifications
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.code}
                  className="pp-card rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:border-[#8B35E8]/70 dark:hover:border-[#B46BFF]/60 transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-[#8B35E8]/15 border border-[#8B35E8]/30 flex items-center justify-center text-[#8B35E8] dark:text-[#B46BFF] shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider pp-muted">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded bg-[#8B35E8]/15 border border-[#8B35E8]/30 text-[#8B35E8] dark:text-[#B46BFF]">
                        {cert.code}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold mt-1.5 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-xs pp-muted mt-1.5 leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── CONTACT ───────── */}
        <ContactSection />
      </main>

      {/* ───────── FOOTER ───────── */}
      <footer className="border-t pp-border py-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs pp-muted">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#8B35E8]" />
            <span className="font-medium text-[#140B24] dark:text-[#FFFFFF]">
              {PERSONAL_INFO.name}
            </span>
            <span>·</span>
            <span>{PERSONAL_INFO.role}</span>
            <span>·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              className="pp-link hover:text-[#B46BFF] transition-colors"
            >
              Resume
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pp-link hover:text-[#B46BFF] transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pp-link hover:text-[#B46BFF] transition-colors"
            >
              LinkedIn
            </a>
            <a href="#home" className="pp-link hover:text-[#B46BFF] transition-colors">
              Top ↑
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
