'use client';

import Link from 'next/link';
import { SlidersHorizontal, X } from 'lucide-react';

export interface CompareDockItem {
  slug: string;
  name: string;
  variantId?: string;
}

interface CompareDockProps {
  selected: CompareDockItem[];
  max?: number;
  onRemove: (slug: string) => void;
  onClear: () => void;
}

export default function CompareDock({
  selected,
  max = 3,
  onRemove,
  onClear,
}: CompareDockProps) {
  if (selected.length < 1) return null;

  const query = selected
    .map((v) => (v.variantId ? `${v.slug}:${v.variantId}` : v.slug))
    .join(',');

  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C2D4E6] bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(29,35,42,0.2)] transition-colors duration-200 dark:border-2 dark:border-white/25 dark:bg-[#1D232A]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 text-xs text-[#1D232A] dark:text-white">
            <SlidersHorizontal className="h-4 w-4 text-[#4A89B0] dark:text-[#74B9DE]" />
            <span>
              <strong className="font-semibold tabular-nums">
                {selected.length} of {max}
              </strong>
              <span className="block text-[11px] leading-tight text-[#424A52]/75 dark:text-white/70">
                vehicles selected
              </span>
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {selected.map((item) => (
              <span
                key={`${item.slug}-${item.variantId ?? 'default'}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C2D4E6]/60 bg-[#EAF4F9] px-2.5 py-1.5 text-xs font-medium text-[#1D232A] dark:border-white/20 dark:bg-black/40 dark:text-white"
              >
                <span>{item.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(item.slug)}
                  aria-label={`Remove ${item.name} from comparison`}
                  className="cursor-pointer text-[#424A52]/70 transition hover:text-[#1D232A] dark:text-white/70 dark:hover:text-white"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/compare?models=${encodeURIComponent(query)}`}
            className="inline-flex h-10 items-center rounded-full bg-[#1D232A] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#4A89B0] dark:bg-[#74B9DE] dark:text-[#1D232A] dark:hover:bg-[#C2D4E6]"
          >
            Compare ({selected.length})
          </Link>
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear comparison selection"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#424A52]/70 transition hover:bg-[#E3ECF4] hover:text-[#1D232A] dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}