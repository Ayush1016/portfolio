import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto h-14 px-4 sm:px-5 rounded-2xl flex items-center justify-between gap-4 border transition-all duration-300 ${
            scrolled
              ? 'bg-[#F6F3FB]/90 dark:bg-[#12091F]/90 backdrop-blur-lg border-[#E1D8F0] dark:border-[#2D1B4D] shadow-lg shadow-[#0B0614]/25'
              : 'bg-[#FFFFFF]/70 dark:bg-[#12091F]/55 backdrop-blur-md border-[#E1D8F0]/80 dark:border-[#2D1B4D]/70'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            className="font-display font-semibold text-sm sm:text-base tracking-tight text-[#140B24] dark:text-[#FFFFFF] flex items-center gap-2.5 shrink-0"
            aria-label="Ayush Raj — Home"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#8B35E8] to-[#B46BFF] shadow-[0_0_10px_#8B35E8]" />
            <span>{PERSONAL_INFO.name}</span>
          </a>

          {/* Pill Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 rounded-xl bg-[#EFEAF7]/70 dark:bg-[#0B0614]/60 p-1 border border-[#E1D8F0]/60 dark:border-[#2D1B4D]/70"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5D4F73] hover:text-[#140B24] dark:text-[#B9ADC9] dark:hover:text-[#FFFFFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pill-active-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#8B35E8] -z-10 shadow-sm shadow-[#8B35E8]/40"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="relative h-9 w-9 inline-flex items-center justify-center rounded-xl border pp-border bg-[#FFFFFF] dark:bg-[#1B1030] text-[#140B24] dark:text-[#FFFFFF] hover:border-[#8B35E8] dark:hover:border-[#B46BFF] transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <motion.span
                key={theme}
                initial={{ rotate: -45, opacity: 0, scale: 0.75 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-[#B46BFF]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#8B35E8]" />
                )}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-xl border pp-border bg-[#FFFFFF] dark:bg-[#1B1030]"
              aria-label="Open menu"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] bg-[#F6F3FB] dark:bg-[#0B0614] flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b pp-border pb-4">
              <span className="font-display font-semibold text-base flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#8B35E8]" />
                {PERSONAL_INFO.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="h-9 w-9 inline-flex items-center justify-center rounded-xl border pp-border"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col my-auto divide-y pp-border" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 flex items-baseline gap-4 group"
                >
                  <span className="font-mono text-xs text-[#8B35E8] dark:text-[#B46BFF]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-xl font-medium group-hover:text-[#B46BFF] transition-colors">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t pp-border pt-4 text-xs pp-muted">
              <span>{PERSONAL_INFO.location}</span>
              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="text-[#8B35E8] dark:text-[#B46BFF] font-medium"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
