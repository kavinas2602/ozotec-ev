'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';

const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface ScrollExpandProps {
  src?: string;
  mediaType?: 'image' | 'video';
  poster?: string;
  alt?: string;
  title?: string;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  overlayAlign?: 'center' | 'left';
  mediaClassName?: string;
  useWindowScroll?: boolean;
  enabled?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  [key: string]: unknown;
}

const ScrollExpand: React.FC<ScrollExpandProps> = ({
  src = '',
  mediaType = 'image',
  poster = '',
  alt = '',
  title = '',
  scrollHint = '',
  startWidth = 62,
  startHeight = 68,
  startRadius = 28,
  endRadius = 24,
  mediaZoom = 1.15,
  scrollDistance = 0.9,
  holdDistance = 0.25,
  smoothing = 0.1,
  overlayScrim = 0.78,
  overlayAlign = 'left',
  mediaClassName = 'object-center',
  useWindowScroll = true,
  enabled = true,
  children,
  className = '',
  style,
  ...rest
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLImageElement & HTMLVideoElement>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);

  const propsRef = useRef({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    overlayAlign,
    useWindowScroll,
    enabled,
  });
  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    overlayAlign,
    useWindowScroll,
    enabled,
  };

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);
    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;

    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;
    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.35, 0.8, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-20 * out}px, 0) scale(${1 + 0.05 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.55, 0.98, p);
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform =
        c.overlayAlign === 'left' && !isMobile
          ? `translate3d(${-44 * (1 - inn)}px, 0, 0)`
          : `translate3d(0, ${14 * (1 - inn)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let current = 0;
    let target = 0;
    let spanH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      const viewH = window.innerHeight;
      const cardH = Math.min((root.clientWidth || 1200) * (9 / 16), viewH * 0.82);
      spanH = viewH * Math.max(0.25, c.scrollDistance);
      track.style.height = `${cardH + spanH + viewH * Math.max(0, c.holdDistance)}px`;
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const top = track.getBoundingClientRect().top;
      return clamp((-top + window.innerHeight * 0.15) / Math.max(1, spanH), 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
    };
  }, [applyProgress]);

  const isLeft = overlayAlign === 'left';

  const media =
    mediaType === 'video' ? (
      <video
        ref={mediaRef}
        className={`absolute inset-0 h-full w-full select-none object-cover [will-change:transform] ${mediaClassName}`}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      <img
        ref={mediaRef}
        className={`absolute inset-0 h-full w-full select-none object-cover [will-change:transform] ${mediaClassName}`}
        src={src}
        alt={alt}
        draggable={false}
      />
    );

  return (
    <div ref={rootRef} className={`relative w-full ${className}`.trim()} style={style} {...rest}>
      <div ref={trackRef} className="relative w-full">
        {/* Sticky centered 16:9 card */}
        <div
          ref={stageRef}
          className="sticky top-[10vh] mx-auto w-full max-w-[1200px] px-4 sm:px-6"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <div
              ref={frameRef}
              className="absolute inset-0 [clip-path:inset(16%_19%_16%_19%_round_28px)] [will-change:clip-path]"
            >
              {media}
              <div
                ref={scrimRef}
                className={`pointer-events-none absolute inset-0 opacity-0 ${
                  isLeft
                    ? 'bg-[linear-gradient(to_right,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.34)_44%,transparent_72%)]'
                    : 'bg-[linear-gradient(to_top,rgba(0,0,0,0.72),rgba(0,0,0,0.1)_45%,rgba(0,0,0,0.3))]'
                }`}
              />
              {children ? (
                <div
                  ref={overlayRef}
                  className={`absolute inset-y-0 left-0 hidden flex-col justify-center opacity-0 [will-change:opacity,transform] md:flex ${
                    isLeft
                      ? 'w-[46%] max-w-[500px] items-start pl-12 pr-4 text-left lg:pl-16'
                      : 'inset-x-0 items-center p-[6%] text-center'
                  }`}
                >
                  {children}
                </div>
              ) : null}
            </div>

            {title ? (
              <div
                ref={titleRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center text-2xl font-bold leading-tight tracking-tight text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.5)] [will-change:opacity,transform] sm:text-4xl md:text-5xl"
              >
                {title}
              </div>
            ) : null}

            {scrollHint ? (
              <div
                ref={hintRef}
                className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs tracking-[0.04em] text-white/70 [will-change:opacity,transform] sm:bottom-5 sm:text-sm"
              >
                {scrollHint}
              </div>
            ) : null}
          </div>

          {/* Mobile caption — sits cleanly below the full 16:9 image */}
          {children ? (
            <div className="mt-4 rounded-2xl bg-white p-5 text-left shadow-sm md:hidden">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;