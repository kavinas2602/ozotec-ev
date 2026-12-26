'use client';

import { useState, type PointerEvent } from 'react';
import Link from 'next/link';

interface Props {
  models: { slug: string; name: string; subtitle: string; description: string }[];
  specs: { slug: string; idcRange: string; topSpeed: string }[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onBook: () => void;
}

export default function HomeHero({ models, specs, activeIndex, onSelect, onBook }: Props) {
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const model = models[activeIndex];
  const spec = specs.find((s) => s.slug === model.slug);

  // The glow follows the mouse
  const moveLight = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  };

  return (
    <section
      onPointerMove={moveLight}
      className="relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-[#0C2A1C] text-white"
    >
      <style>{`
        @keyframes ride-in { from { opacity: 0; transform: translateX(14%); } to { opacity: 1; transform: none; } }
        .ride-in { animation: ride-in .7s cubic-bezier(.16,1,.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .ride-in { animation: none; } }
      `}</style>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(600px_circle_at_var(--x,50%)_var(--y,55%),#2F7A57,transparent_70%)]" />

      <div className="mx-auto w-full max-w-[1440px] px-5 pt-12 sm:px-8">
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
          Your everyday electric moped.
        </h1>
        <p className="mt-4 max-w-md text-sm text-white/75">{model.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/vehicles/${model.slug}`}
            className="rounded-full bg-[#C8F560] px-7 py-3.5 text-sm font-semibold text-[#0C2A1C] transition hover:bg-white"
          >
            Explore {model.name}
          </Link>
          <button
            type="button"
            onClick={onBook}
            className="cursor-pointer rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold transition hover:bg-white/10"
          >
            Book a test ride
          </button>
        </div>
      </div>

      <div className="relative flex min-h-[300px] flex-1 items-center justify-center px-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute select-none whitespace-nowrap text-[19vw] font-bold leading-none tracking-tighter text-white/[0.08]"
        >
          {model.name}
        </span>
        {!missing[model.slug] && (
          <img
            key={model.slug}
            src={`/vehicles/${model.slug}.png`}
            alt={model.name}
            onError={() => setMissing((m) => ({ ...m, [model.slug]: true }))}
            className="ride-in relative max-h-[46svh] w-auto max-w-full object-contain drop-shadow-[0_40px_30px_rgba(0,0,0,0.45)]"
          />
        )}
      </div>

      <div className="border-t border-white/15 bg-black/20 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-5 px-5 py-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto">
            {models.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                aria-pressed={i === activeIndex}
                onClick={() => onSelect(i)}
                className={`shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  i === activeIndex ? 'bg-white text-[#0C2A1C]' : 'text-white/75 hover:bg-white/10'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
          {spec && (
            <dl className="flex gap-10">
              <div>
                <dt className="text-xs text-white/60">IDC range*</dt>
                <dd className="text-xl font-semibold">{spec.idcRange}</dd>
              </div>
              <div>
                <dt className="text-xs text-white/60">Top speed*</dt>
                <dd className="text-xl font-semibold">{spec.topSpeed}</dd>
              </div>
            </dl>
          )}
        </div>
        <p className="px-5 pb-3 text-center text-[11px] text-white/50">
          *Brochure figures. Range and speed depend on variant and riding conditions.
        </p>
      </div>
    </section>
  );
}