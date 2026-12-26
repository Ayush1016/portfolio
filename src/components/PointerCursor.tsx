import React, { useEffect, useRef, useState } from 'react';

/**
 * Brand-new futuristic purple cursor:
 * - Default: 6px white center dot + 32px thin violet ring + soft purple glow
 * - Buttons/links hover: ring expands to 48px, brighter purple, dot stays visible
 * - Project cards hover: ring gently expands to 40px with subtle purple glow
 * - Click: brief subtle scale-down
 * - Disabled on touch/mobile and respects prefers-reduced-motion
 */
export const PointerCursor: React.FC = () => {
  const [active, setActive] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setActive(finePointer.matches && !reducedMotion.matches);

    sync();
    finePointer.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!active) {
      root.classList.remove('has-custom-cursor');
      return;
    }

    root.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let pressed = false;
    let mode: 'default' | 'interactive' | 'card' = 'default';
    let rafId = 0;

    const setVisibility = (show: boolean) => {
      visible = show;
      const val = show ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = val;
      if (ringRef.current) ringRef.current.style.opacity = val;
    };

    const applyRingStyle = () => {
      const ring = ringRef.current;
      if (!ring) return;

      if (mode === 'interactive') {
        ring.style.width = '48px';
        ring.style.height = '48px';
        ring.style.borderColor = '#B46BFF';
        ring.style.boxShadow = '0 0 18px rgba(180, 107, 255, 0.45)';
        ring.style.backgroundColor = 'rgba(139, 53, 232, 0.08)';
      } else if (mode === 'card') {
        ring.style.width = '40px';
        ring.style.height = '40px';
        ring.style.borderColor = 'rgba(180, 107, 255, 0.85)';
        ring.style.boxShadow = '0 0 14px rgba(139, 53, 232, 0.35)';
        ring.style.backgroundColor = 'rgba(139, 53, 232, 0.05)';
      } else {
        ring.style.width = '32px';
        ring.style.height = '32px';
        ring.style.borderColor = 'rgba(139, 53, 232, 0.72)';
        ring.style.boxShadow = '0 0 12px rgba(139, 53, 232, 0.28)';
        ring.style.backgroundColor = 'transparent';
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        setVisibility(true);
      }

      const target = e.target as HTMLElement | null;
      const nextMode: typeof mode = target?.closest('a, button, [role="button"]')
        ? 'interactive'
        : target?.closest('[data-cursor="card"]')
        ? 'card'
        : 'default';

      if (nextMode !== mode) {
        mode = nextMode;
        applyRingStyle();
      }
    };

    const onMouseDown = () => {
      pressed = true;
    };

    const onMouseUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      pressed = false;
      setVisibility(false);
    };

    const tick = () => {
      // Exact zero-lag synchronization for the 6px center dot
      if (dotRef.current) {
        const dotScale = pressed ? 0.8 : 1;
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      // Crisp smooth follow for the outer ring without excessive trailing
      ringX += (mouseX - ringX) * 0.24;
      ringY += (mouseY - ringY) * 0.24;
      if (ringRef.current) {
        const ringScale = pressed ? 0.85 : 1;
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    applyRingStyle();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[250]" aria-hidden="true">
      {/* Thin circular violet outer ring (32px default -> 40px card -> 48px button/link) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full border"
        style={{
          width: '32px',
          height: '32px',
          opacity: 0,
          willChange: 'transform, width, height',
          transition:
            'width 180ms ease-out, height 180ms ease-out, border-color 180ms ease-out, box-shadow 180ms ease-out, background-color 180ms ease-out, opacity 150ms ease-out',
        }}
      />

      {/* Crisp 6px white center dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full bg-[#FFFFFF]"
        style={{
          width: '6px',
          height: '6px',
          opacity: 0,
          boxShadow: '0 0 8px rgba(180, 107, 255, 0.85)',
          willChange: 'transform',
          transition: 'opacity 150ms ease-out',
        }}
      />
    </div>
  );
};
