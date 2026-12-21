'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

// Shared section IDs for your friend building the /ownership page
export const OWNERSHIP_SECTION_IDS = {
  charging: 'charging',
  warranty: 'warranty',
  range: 'range',
  support: 'people-support',
} as const;

const CONFIDENCE_ITEMS = [
  {
    title: 'Charging',
    description:
      'Made understandable. At home, on your schedule. Know what your setup needs and everyday options.',
    href: `/ownership#${OWNERSHIP_SECTION_IDS.charging}`,
  },
  {
    title: 'Battery & Warranty',
    description:
      'Explained inside and out. Understand your configuration, capacity, and what its cover includes.',
    href: `/ownership#${OWNERSHIP_SECTION_IDS.warranty}`,
  },
  {
    title: 'Real-World Fit',
    description:
      'Make sense of range, riding conditions, battery lifespan, and your everyday commuting needs.',
    href: `/ownership#${OWNERSHIP_SECTION_IDS.range}`,
  },
  {
    title: 'People & Support',
    description:
      'Connect with Ozotec for the next step, servicing, or a friendly helping hand whenever needed.',
    href: '/findozo',
  },
];

export default function OwnershipConfidence() {
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const track = trackRef.current;
      const fill = fillRef.current;
      if (!track || !fill) return;

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;

      // Measures the line itself:
      // Starts at 0% when the line enters near the bottom (90% vh)
      // Reaches 100% as the line scrolls up to 20% vh
      const start = vh * 0.9;
      const end = vh * 0.2;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));

      fill.style.transform = `scaleX(${progress})`;

      dotRefs.current.forEach((dot, index) => {
        if (!dot) return;
        const threshold = index * 0.25;
        const active = progress >= threshold;
        dot.dataset.active = active ? 'true' : 'false';
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="w-full py-20 sm:py-24 bg-white dark:bg-neutral-950 transition-colors duration-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto sm:mx-0 text-center sm:text-left mb-14 sm:mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#52B788] mb-4">
            Confidence comes from clarity
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05] text-neutral-950 dark:text-white">
            Know your ride.
            <span className="block text-[#1F4532] dark:text-[#52B788] mt-1">
              Love the journey.
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-500 dark:text-white">
            Let&apos;s make electric feel familiar.
          </p>
        </div>

        {/* Scroll-linked horizontal line + 4-column grid */}
        <div className="relative">
          {/* Base track (desktop) */}
          <div
            ref={trackRef}
            className="hidden lg:block relative h-[2px] w-full bg-neutral-200 dark:bg-white/25 overflow-hidden"
          >
            <div
              ref={fillRef}
              className="h-full w-full bg-[#1F4532] dark:bg-[#52B788] origin-left will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {CONFIDENCE_ITEMS.map(({ title, description, href }, index) => (
              <Link
                key={title}
                href={href}
                className="group relative flex flex-col items-center text-center sm:items-start sm:text-left justify-between pt-8 lg:pt-12 pb-8 lg:pb-6 lg:pr-8 lg:pl-6 first:lg:pl-0 border-t lg:border-t-0 lg:border-l first:lg:border-l-0 border-neutral-200 dark:border-white/25 transition-colors"
              >
                {/* Node dot sitting on the line (desktop) */}
                <span
                  ref={(el) => {
                    dotRefs.current[index] = el;
                  }}
                  data-active="false"
                  aria-hidden="true"
                  className={`hidden lg:block absolute -top-[6px] left-0 h-2.5 w-2.5 rounded-full border-2 transition-colors duration-200 border-neutral-300 bg-white dark:border-white/50 dark:bg-neutral-950 data-[active=true]:border-[#1F4532] data-[active=true]:bg-[#1F4532] dark:data-[active=true]:border-[#52B788] dark:data-[active=true]:bg-[#52B788] ${
                    index === 0 ? 'translate-x-0' : '-translate-x-1/2'
                  }`}
                />

                <div className="space-y-3">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white group-hover:text-[#1F4532] dark:group-hover:text-[#52B788] transition-colors">
                    {title}
                  </h3>
                  <p className="text-sm text-neutral-500 dark:text-white leading-relaxed max-w-[260px] mx-auto sm:mx-0">
                    {description}
                  </p>
                </div>

                <span className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-[#1F4532] dark:text-[#52B788]">
                  Learn more
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Partner Strip */}
        <div className="mt-14 sm:mt-16 rounded-2xl border border-neutral-200 dark:border-2 dark:border-white/30 bg-[#F3F6F1]/60 dark:bg-black px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-neutral-600 dark:text-white">
            <span className="font-semibold uppercase tracking-[0.18em] text-[11px] text-[#52B788]">
              Grow with Ozotec
            </span>
            <span className="mx-2.5 text-neutral-300 dark:text-white/50">&bull;</span>
            Big plans deserve an electric partner. Explore dealership opportunities.
          </p>

          <Link
            href="/partner"
            className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#1F4532]/25 dark:border-[#52B788]/60 bg-white dark:bg-[#1F4532] px-6 py-2.5 text-sm font-medium text-[#1F4532] dark:text-white hover:bg-[#1F4532] hover:text-white dark:hover:bg-[#52B788] dark:hover:text-black transition-colors self-center shrink-0"
          >
            Let&apos;s build together
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}