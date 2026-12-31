'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type Phase = 'idle' | 'in' | 'out';

export default function PageLoader() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        anchor.target === '_blank'
      ) {
        return;
      }

      if (href === pathname) return;

      e.preventDefault();
      clearTimers();
      setPhase('in');

      // Wait for the smooth slide-up to finish before changing routes
      const pushTimer = setTimeout(() => {
        router.push(href);
      }, 480);

      timersRef.current.push(pushTimer);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      clearTimers();
    };
  }, [pathname, router]);

  useEffect(() => {
    if (phase !== 'in') return;

    const holdTimer = setTimeout(() => {
      setPhase('out');

      // Reset silently back to the bottom after it exits off the top
      const resetTimer = setTimeout(() => {
        setPhase('idle');
      }, 520);

      timersRef.current.push(resetTimer);
    }, 450);

    timersRef.current.push(holdTimer);

    return () => {
      clearTimeout(holdTimer);
    };
  }, [pathname]);

  const positionClass =
    phase === 'in'
      ? 'translate-y-0 transition-transform duration-[480ms] ease-[cubic-bezier(0.76,0,0.24,1)]'
      : phase === 'out'
      ? '-translate-y-full transition-transform duration-[500ms] ease-[cubic-bezier(0.76,0,0.24,1)]'
      : 'translate-y-full transition-none';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B0F13] will-change-transform ${positionClass}`}
    >
      <div className="flex flex-col items-center gap-4">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={`h-14 w-14 text-[#74B9DE] ${
            phase === 'in'
              ? 'opacity-100 scale-100 rotate-[360deg] transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]'
              : 'opacity-0 scale-80 rotate-0 transition-none'
          }`}
        >
          <circle
            cx="24"
            cy="24"
            r="21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.35"
          />
          <path
            d="M27.5 11L15 26.5H23.5L20.5 37L33 21.5H24.5L27.5 11Z"
            fill="currentColor"
          />
        </svg>

        <span
          className={`text-[11px] font-semibold uppercase tracking-[0.35em] text-[#EAF4F9] ${
            phase === 'in'
              ? 'opacity-100 translate-y-0 transition-all duration-500 delay-150'
              : 'opacity-0 translate-y-2 transition-none'
          }`}
        >
          Ozotec
        </span>
      </div>
    </div>
  );
}