'use client';

import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';

export interface PaintSlide {
  id: string;
  name: string;
  color: string; // Hex background color matched to the paint
  image: string; // Path or imported URL
}

export interface SpecItem {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface ScooterPaintCarouselProps {
  heroWord?: string;
  slides?: PaintSlide[];
  specs?: SpecItem[];
  autoplayMs?: number;
  transitionMs?: number;
  className?: string;
}

// Default slides mapped to your 4 uploaded images
const DEFAULT_SLIDES: PaintSlide[] = [
  {
    id: 'graphite',
    name: 'Graphite Grey',
    color: '#3f4247',
    image: '/images/vehicles/2.jpg',
  },
  {
    id: 'silver',
    name: 'Liquid Silver',
    color: '#6e7682',
    image: '/images/vehicles/3.jpg',
  },
  {
    id: 'cyan',
    name: 'Electric Cyan',
    color: '#0e6f8f',
    image: '/images/vehicles/4.jpg',
  },
  {
    id: 'pearl-white',
    name: 'Pearl White',
    color: '#5a636e',
    image: '/images/vehicles/5.jpg',
  },
];

const DEFAULT_SPECS: SpecItem[] = [
  {
    label: 'Range (per charge)',
    value: '120 km',
    icon: (
      <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <path d="M10 20.5S2 13.4 2 8.6a8 8 0 0 1 16 0c0 4.8-8 11.9-8 11.9z" />
        <path d="M10 13.6s-4.2-2.2-4.2-5.2a4.2 4.2 0 0 1 8.4 0c0 3-4.2 5.2-4.2 5.2z" />
        <circle cx="10" cy="8.5" r=".9" />
      </svg>
    ),
  },
  {
    label: 'Top Speed',
    value: '65 km/h',
    icon: (
      <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <path d="M10 11.5V2.8a8.7 8.7 0 1 1-6.6 3z" />
      </svg>
    ),
  },
  {
    label: 'Acceleration',
    value: '3.8 seconds',
    icon: (
      <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <path d="M7.2 2h7.3l-2.4 6.6h5.2L6.8 20.4l2.1-7.8H3.3z" />
      </svg>
    ),
  },
  {
    label: 'Cooling',
    value: 'Air / Passive',
    icon: (
      <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <circle cx="10" cy="11" r="2" />
        <path d="M10 9C6 7 6.2 2.6 9.4 2.4c3.4-.2 3.5 4 .6 6.6zM12 11c2-4 6.4-3.8 6.6-.6.2 3.4-4 3.5-6.6.6zM10 13c4 2 3.8 6.4.6 6.6-3.4.2-3.5-4-.6-6.6zM8 11c-2 4-6.4 3.8-6.6.6C1.2 8.2 5.4 8.1 8 11z" />
      </svg>
    ),
  },
  {
    label: 'Motor Power',
    value: '2.5 kW Hub',
    icon: (
      <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <path d="m8.6 14.4-6-7.3 4.6-3.8 3.8 4.6 3.8-4.6 4.6 3.8-6 7.3M4.5 9.4l4.6-3.8M17.5 9.4l-4.6-3.8" />
        <circle cx="11" cy="15.8" r="3.6" />
        <circle cx="11" cy="15.8" r=".9" />
      </svg>
    ),
  },
  {
    label: 'Seat Capacity',
    value: '2 seats',
    icon: (
      <svg viewBox="0 0 20 22" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="w-full h-auto">
        <path d="M5.4 12.2V5.6A3.6 3.6 0 0 1 9 2h2a3.6 3.6 0 0 1 3.6 3.6v6.6" />
        <path d="M5.4 12.2h9.2l2 3.2a1.5 1.5 0 0 1-1.3 2.3H4.7a1.5 1.5 0 0 1-1.3-2.3zM7.4 17.7v2.6M12.6 17.7v2.6" />
      </svg>
    ),
  },
];

// Color helpers for smooth RGB interpolation
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function shadeOrTint(rgb: [number, number, number], amount: number): string {
  const [r, g, b] = rgb.map((c) => {
    const val = amount < 0 ? c * (1 + amount) : c + (255 - c) * amount;
    return Math.round(Math.max(0, Math.min(255, val)));
  });
  return `rgb(${r}, ${g},${b})`;
}

// cubic-bezier(0.51, 0, 0, 0.98) solver via bisection
function sampleBezier(p1x: number, p1y: number, p2x: number, p2y: number, x: number): number {
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;

  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 24; i++) {
    t = (lo + hi) * 0.5;
    const xEst = ((ax * t + bx) * t + cx) * t;
    if (xEst < x) lo = t;
    else hi = t;
  }
  return ((ay * t + by) * t + cy) * t;
}

const easeCarousel = (x: number) => sampleBezier(0.51, 0, 0, 0.98, Math.max(0, Math.min(1, x)));

const GRADIENT_STOPS: Array<[number, number]> = [
  [0, -0.34],
  [9, -0.26],
  [15, -0.2],
  [25, -0.08],
  [31, 0],
  [37, 0.08],
  [47, 0.21],
  [56, 0.36],
  [65, 0.53],
  [75, 0.66],
  [86, 0.755],
  [100, 0.82],
];

export const ScooterPaintCarousel: React.FC<ScooterPaintCarouselProps> = ({
  heroWord = 'RIDE OUT',
  slides = DEFAULT_SLIDES,
  specs = DEFAULT_SPECS,
  autoplayMs = 2000,
  transitionMs = 1400,
  className = '',
}) => {
  const [pos, setPos] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const posRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const animRef = useRef<{ from: number; to: number; start: number } | null>(null);
  const queuedStepRef = useRef<number | null>(null);
  const autoplayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startPos: number;
    active: boolean;
    trail: Array<{ x: number; t: number }>;
  } | null>(null);

  const reducedMotion = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const slideCount = slides.length;
  const mod = (n: number, m: number) => ((n % m) + m) % m;
  const activeSlideIndex = mod(Math.round(pos), slideCount);

  // Interpolated background color
  const currentRgb = useMemo<[number, number, number]>(() => {
    const i0 = mod(Math.floor(pos), slideCount);
    const i1 = mod(Math.floor(pos) + 1, slideCount);
    const f = pos - Math.floor(pos);
    const c0 = hexToRgb(slides[i0].color);
    const c1 = hexToRgb(slides[i1].color);
    return [
      c0[0] + (c1[0] - c0[0]) * f,
      c0[1] + (c1[1] - c0[1]) * f,
      c0[2] + (c1[2] - c0[2]) * f,
    ];
  }, [pos, slides, slideCount]);

  const backgroundGradient = useMemo(() => {
    const stops = GRADIENT_STOPS.map(([pct, amt]) => `${shadeOrTint(currentRgb, amt)}${pct}%`);
    return `linear-gradient(to bottom, ${stops.join(', ')})`;
  }, [currentRgb]);

  const clearAutoplay = useCallback(() => {
    if (autoplayTimerRef.current) {
      clearTimeout(autoplayTimerRef.current);
      autoplayTimerRef.current = null;
    }
  }, []);

  const stopAnim = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    animRef.current = null;
  }, []);

  const scheduleAutoplay = useCallback(() => {
    clearAutoplay();
    if (reducedMotion || animRef.current || dragRef.current?.active) return;
    autoplayTimerRef.current = setTimeout(() => {
      moveTo(Math.round(posRef.current) + 1, false);
    }, autoplayMs);
  }, [autoplayMs, clearAutoplay, reducedMotion]);

  const moveTo = useCallback(
    (target: number, announce = true) => {
      stopAnim();
      clearAutoplay();

      if (reducedMotion) {
        posRef.current = target;
        setPos(target);
        if (announce) setAnnouncement(slides[mod(target, slideCount)].name);
        return;
      }

      const from = posRef.current;
      animRef.current = { from, to: target, start: performance.now() };

      const tick = (now: number) => {
        const anim = animRef.current;
        if (!anim) return;
        const x = Math.min(1, (now - anim.start) / transitionMs);
        const nextPos = anim.from + (anim.to - anim.from) * easeCarousel(x);
        posRef.current = nextPos;
        setPos(nextPos);

        if (x < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          posRef.current = anim.to;
          setPos(anim.to);
          animRef.current = null;
          rafRef.current = null;
          if (announce) setAnnouncement(slides[mod(anim.to, slideCount)].name);

          if (queuedStepRef.current !== null) {
            const step = queuedStepRef.current;
            queuedStepRef.current = null;
            moveTo(anim.to + step, true);
          } else {
            scheduleAutoplay();
          }
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [clearAutoplay, reducedMotion, scheduleAutoplay, slideCount, slides, stopAnim, transitionMs]
  );

  // Smoothly move the shortest distance when clicking a color swatch
  const handleSelectColor = useCallback(
    (targetIndex: number) => {
      if (dragRef.current?.active) return;
      const currentRounded = Math.round(posRef.current);
      const currentMod = mod(currentRounded, slideCount);
      let delta = targetIndex - currentMod;

      if (delta > slideCount / 2) delta -= slideCount;
      if (delta < -slideCount / 2) delta += slideCount;

      if (delta !== 0) {
        moveTo(currentRounded + delta, true);
      }
    },
    [moveTo, slideCount]
  );

  // Start autoplay on mount
  useEffect(() => {
    const startTimer = setTimeout(() => scheduleAutoplay(), 1000);
    return () => {
      clearTimeout(startTimer);
      clearAutoplay();
      stopAnim();
    };
  }, [clearAutoplay, scheduleAutoplay, stopAnim]);

  // Pointer drag handlers
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    stopAnim();
    clearAutoplay();
    queuedStepRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startPos: posRef.current,
      active: false,
      trail: [{ x: e.clientX, t: performance.now() }],
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.active) {
      if (Math.abs(dx) > 5 && Math.abs(dx) > Math.abs(dy)) {
        drag.active = true;
        setIsDragging(true);
      } else {
        return;
      }
    }

    const stepPx = Math.max(320, e.currentTarget.clientWidth * 0.54);
    const nextPos = drag.startPos - dx / stepPx;
    posRef.current = nextPos;
    setPos(nextPos);

    const now = performance.now();
    drag.trail.push({ x: e.clientX, t: now });
    drag.trail = drag.trail.filter((p) => now - p.t <= 90);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragRef.current = null;
    setIsDragging(false);

    if (!drag.active) {
      scheduleAutoplay();
      return;
    }

    const now = performance.now();
    const recent = drag.trail.filter((p) => now - p.t <= 90);
    let velocity = 0;
    if (recent.length >= 2) {
      const first = recent[0];
      const last = recent[recent.length - 1];
      const dt = last.t - first.t;
      if (dt > 0) velocity = (last.x - first.x) / dt;
    }

    let target = Math.round(posRef.current);
    if (Math.abs(velocity) > 0.45) {
      target = velocity < 0 ? Math.ceil(posRef.current) : Math.floor(posRef.current);
    }
    moveTo(target, true);
  };

  // Render visible slides around current `pos`
  const centerIdx = Math.round(pos);
  const visibleIndices = [centerIdx - 2, centerIdx - 1, centerIdx, centerIdx + 1, centerIdx + 2];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Scooter paint colour comparison"
      className={`relative w-full h-[100svh] min-h-[540px] overflow-hidden isolate select-none ${className}`}
      style={{ background: backgroundGradient }}
    >
      {/* Layer 0: Subtle dot grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[42%] z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.29) 1.15px, transparent 1.75px)',
          backgroundSize: '42px 38px',
          maskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 25%, transparent 100%)',
        }}
      />

      {/* Layer 1: Oversized background headline (sits behind the scooters) */}
      <h1
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[18%] z-[1] flex justify-center items-center text-white font-medium uppercase leading-none tracking-[0.04em] whitespace-nowrap"
        style={{ fontSize: 'clamp(4.2rem, 15.5vw, 15rem)' }}
      >
        {heroWord}
      </h1>

      {/* Layer 2: Scooter slides */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
        {visibleIndices
          .sort((a, b) => Math.abs(b - pos) - Math.abs(a - pos)) // farthest first, center on top
          .map((i) => {
            const slide = slides[mod(i, slideCount)];
            const offset = i - pos;
            const amount = Math.min(1, Math.abs(offset));
            const scale = 1 + (0.596774 - 1) * amount;
            const blurPx = 4.5 * amount;
            const translateXPercent = offset * 54;
            const translateYPercent = -amount * 14;

            return (
              <div
                key={i}
                className="absolute left-1/2 top-[48%] w-[min(92vw,760px)] will-change-transform"
                style={{
                  transform: `translate(-50%, -50%) translateX(${translateXPercent}\%) translateY(${translateYPercent}%) scale(${scale})`, filter: blurPx > 0.06 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                  opacity: Math.abs(offset) > 1.7 ? 0 : 1,
                }}
              >
                <img
                  src={slide.image}
                  alt={slide.name}
                  draggable={false}
                  className="w-full h-auto object-contain drop-shadow-[0_28px_22px_rgba(10,7,10,0.38)]"
                />
              </div>
            );
          })}
      </div>

      {/* Layer 3: Drag/swipe surface */}
      <div
        aria-hidden="true"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onLostPointerCapture={onPointerUp}
        className={`absolute inset-0 z-[3] touch-pan-y ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`} />  {/* Layer 4: Bottom Square Color Palette Selector + Translucent Spec Row */} <div className="absolute bottom-3 md:bottom-7 left-1/2 -translate-x-1/2 z-[5] w-[calc(100\%-24px)] md:w-[min(calc(100\%-48px),1313px)] flex flex-col items-center gap-3 md:gap-4"> {/* Monochrome Square Color Palette Swatches */} <div role="tablist" aria-label="Choose scooter colour" className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white/85 px-2.5 py-2 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.22)] backdrop-blur-md" > {slides.map((slide, index) => { const isActive = index === activeSlideIndex; return ( <button key={slide.id} type="button" role="tab" aria-selected={isActive} aria-label={`Select ${slide.name}`}
                onClick={() => handleSelectColor(index)}
                className={`group flex items-center gap-2 rounded-md transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#0A0A0A] py-1.5 pl-1.5 pr-3.5 text-white shadow-sm'
                    : 'p-1 hover:bg-neutral-200/80'
                }`}
              >
                <span
                  className={`block h-6 w-6 rounded-sm border border-black/20 shadow-inner transition-transform duration-200 ${
                    isActive ? 'scale-100 ring-2 ring-white/80' : 'group-hover:scale-110'
                  }`}
                  style={{ backgroundColor: slide.color }}
                />
                {isActive && (
                  <span className="whitespace-nowrap text-xs font-semibold tracking-wide">
                    {slide.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Fixed Translucent Spec Row */}
        <div className="w-full rounded-2xl bg-[#f6f6f6]/95 backdrop-blur-sm text-[#1d222b] px-4 py-3 md:px-8 md:py-4">
          <div className="flex items-center justify-between gap-3 mb-3 md:mb-4">
            <h2 className="text-sm md:text-lg font-medium tracking-[-0.013em]">
              Bike Spec Details —{' '}
              <span className="text-[#4b4f57] font-normal">
                {slides[activeSlideIndex].name}
              </span>
            </h2>
            <button
              type="button"
              className="px-3.5 md:px-5 h-7 md:h-8 rounded-full bg-white text-[#1d222b] text-[11px] md:text-xs font-medium shadow-[0_2px_8px_rgba(20,20,30,0.07)] cursor-pointer"
            >
              View Full Specs
            </button>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-3">
            {specs.map((spec, idx) => (
              <li
                key={spec.label}
                className={`grid grid-cols-[18px_1fr] items-center gap-2.5 md:gap-3.5 ${ idx > 0 ? 'lg:border-l lg:border-[#1d222b]/10 lg:pl-6' : 'lg:pl-1' }`} > <span className="w-[18px] text-[#1d222b]">{spec.icon}</span> <dl className="leading-tight"> <dt className="text-[11px] md:text-[12.5px] text-[#4b4f57] whitespace-nowrap"> {spec.label} </dt> <dd className="text-xs md:text-[14.5px] font-semibold tracking-[0.008em] mt-1 whitespace-nowrap"> {spec.value} </dd> </dl> </li> ))} </ul> </div> </div>  {/* Screen-reader live region */} <p className="sr-only" aria-live="polite"> {announcement ? `Showing ${announcement}` : ''}
      </p>
    </section>
  );
};

export default ScooterPaintCarousel;