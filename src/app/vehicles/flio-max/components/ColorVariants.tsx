'use client';

import { useEffect, useRef, useState } from 'react';
import { Oswald, Inter } from 'next/font/google';

const displayFont = Oswald({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-flio-max-display',
});

const bodyFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-flio-max-body',
});

export interface FlioMaxColorVariant {
  id: string;
  name: string;
  image: string;
  collapsedBg: string;
  expandedBg: string;
  wordmarkMuted: string;
  wordmarkBright: string;
}

const FLIO_MAX_VARIANTS: FlioMaxColorVariant[] = [
  {
    id: 'glossy-white',
    name: 'Glossy White',
    image: '/images/vehicles/flio-max/shades/white.png',
    collapsedBg: '#dde2e8',
    expandedBg: '#7f93a8',
    wordmarkMuted: 'rgba(255,255,255,0.32)',
    wordmarkBright: 'rgba(255,255,255,0.94)',
  },
  {
    id: 'cosmic-blue',
    name: 'Cosmic Blue',
    image: '/images/vehicles/flio-max/shades/glacier-blue.png',
    collapsedBg: '#c9dcf0',
    expandedBg: '#3e6f9e',
    wordmarkMuted: 'rgba(255,255,255,0.30)',
    wordmarkBright: 'rgba(255,255,255,0.94)',
  },
  {
    id: 'glossy-silver',
    name: 'Glossy Silver',
    image: '/images/vehicles/flio-max/shades/silver.png',
    collapsedBg: '#d0d5dc',
    expandedBg: '#5b6470',
    wordmarkMuted: 'rgba(255,255,255,0.30)',
    wordmarkBright: 'rgba(255,255,255,0.94)',
  },
];

export interface ColorVariantsProps {
  variants?: FlioMaxColorVariant[];
  title?: string;
  onSelectVariant?: (variant: FlioMaxColorVariant) => void;
  className?: string;
}

export default function ColorVariants({
  variants = FLIO_MAX_VARIANTS,
  title = 'FLIO MAX Color Variants',
  onSelectVariant,
  className = '',
}: ColorVariantsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Smooth, glitch-free center-picking on mobile scroll
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    let rafId: number | null = null;

    const updateActive = () => {
      rafId = null;
      if (!mq.matches) return;

      const viewportCenter = window.innerHeight * 0.5;
      let closestIdx = -1;
      let minDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Skip cards completely outside the viewport
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;

        const cardCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx !== -1) {
        setActiveIdx((prev) => (prev === closestIdx ? prev : closestIdx));
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    const setup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (mq.matches) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        updateActive();
      }
    };

    setup();
    mq.addEventListener('change', setup);

    return () => {
      mq.removeEventListener('change', setup);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [variants.length]);

  return (
    <section
      aria-label={title}
      className={`${displayFont.variable} ${bodyFont.variable} w-full bg-[#e6e8ec] px-4 py-12 sm:px-6 lg:px-10 ${className}`}
      style={{ fontFamily: 'var(--font-flio-max-body), sans-serif' }}
    >
      <div className="mx-auto max-w-[1280px]">
        <h2
          className="mb-6 text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#1d222b]"
          style={{ fontFamily: 'var(--font-flio-max-display), sans-serif' }}
        >
          {title}
        </h2>

        <div
          className="flex flex-col md:flex-row h-auto md:h-[540px] w-full gap-5 md:gap-0 md:overflow-hidden md:rounded-3xl md:shadow-[0_24px_60px_rgba(16,22,34,0.12)]"
          onMouseLeave={() => {
            if (window.matchMedia('(min-width: 768px)').matches) {
              setActiveIdx(0);
            }
          }}
        >
          {variants.map((variant, idx) => {
            const isActive = idx === activeIdx;

            return (
              <div
                key={variant.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-idx={idx}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                data-active={isActive}
                onMouseEnter={() => {
                  if (window.matchMedia('(min-width: 768px)').matches) {
                    setActiveIdx(idx);
                  }
                }}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => {
                  setActiveIdx(idx);
                  onSelectVariant?.(variant);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                    onSelectVariant?.(variant);
                  }
                }}
                className={`relative flex flex-1 min-h-[340px] sm:min-h-[380px] md:min-h-0 md:data-[active=true]:flex-[2.6] md:data-[active=false]:flex-[0.85] flex-col justify-between overflow-hidden rounded-3xl md:rounded-none cursor-pointer outline-none will-change-transform transition-[flex-grow,background-color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:duration-700 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${
                  isActive
                    ? 'scale-[1.02] shadow-[0_24px_50px_rgba(16,22,34,0.22)] md:scale-100 md:shadow-none z-10'
                    : 'scale-[0.97] shadow-[0_10px_24px_rgba(16,22,34,0.08)] md:scale-100 md:shadow-none z-0'
                }`}
                style={{
                  backgroundColor: isActive ? variant.expandedBg : variant.collapsedBg,
                }}
              >
                {/* Stacked FLIO MAX background wordmark */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none select-none absolute inset-x-2 top-5 sm:top-6 z-0 flex flex-col items-center uppercase leading-[0.82] tracking-[-0.02em] will-change-transform transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    isActive
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 -translate-y-4 scale-95'
                  }`}
                  style={{ fontFamily: 'var(--font-flio-max-display), sans-serif' }}
                >
                  <span
                    className="text-[clamp(3.6rem,16vw,6.8rem)] md:text-[clamp(3.2rem,7.2vw,6.8rem)] font-bold"
                    style={{ color: variant.wordmarkMuted }}
                  >
                    FLIO MAX
                  </span>
                  <span
                    className="text-[clamp(3.6rem,16vw,6.8rem)] md:text-[clamp(3.2rem,7.2vw,6.8rem)] font-bold -mt-[0.16em]"
                    style={{ color: variant.wordmarkBright }}
                  >
                    FLIO MAX
                  </span>
                  <span
                    className="text-[clamp(3.6rem,16vw,6.8rem)] md:text-[clamp(3.2rem,7.2vw,6.8rem)] font-bold -mt-[0.16em]"
                    style={{ color: variant.wordmarkMuted }}
                  >
                    FLIO MAX
                  </span>
                </div>

                {/* Scooter image */}
                <div className="relative z-10 flex flex-1 min-h-0 w-full items-center md:items-end justify-center px-4 pt-10 pb-2 md:px-6 md:pt-14">
                  <img
                    src={variant.image}
                    alt={`FLIO MAX ${variant.name}`}
                    draggable={false}
                    className={`h-[260px] sm:h-[300px] md:h-full max-h-full w-auto max-w-full object-contain origin-center md:origin-bottom will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] drop-shadow-[0_24px_24px_rgba(10,14,20,0.34)] ${
                      isActive
                        ? 'scale-110 -translate-y-2 md:scale-105 md:-translate-y-1'
                        : 'scale-90 translate-y-1 md:scale-85 md:translate-y-0'
                    }`}
                  />
                </div>

                {/* Bottom color name — fixed font size, GPU scale only (no reflow) */}
                <div
                  className={`relative z-20 shrink-0 px-6 pb-5 pt-2 text-center transition-colors duration-400 ${
                    isActive ? 'text-white' : 'text-[#1d222b]'
                  }`}
                >
                  <p
                    className={`text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] will-change-transform transition-transform duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive ? 'scale-105' : 'scale-90'
                    }`}
                    style={{ fontFamily: 'var(--font-flio-max-display), sans-serif' }}
                  >
                    {variant.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}