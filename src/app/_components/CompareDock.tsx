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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE4D8] bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(16,24,20,0.25)]">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 text-xs text-[#2B3730]">
            <SlidersHorizontal className="h-4 w-4 text-[#1F4532]" />
            <span>
              <strong className="font-semibold tabular-nums">
                {selected.length} of {max}
              </strong>
              <span className="block text-[11px] leading-tight text-[#647169]">
                vehicles selected
              </span>
            </span>
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {selected.map((item) => (
              <span
                key={`${item.slug}-${item.variantId ?? 'default'}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EFF3ED] px-2.5 py-1.5 text-xs font-medium text-[#1F2D25]"
              >
                <span>{item.name}</span>
                <button
                  type="button"
                  onClick={() => onRemove(item.slug)}
                  aria-label={`Remove ${item.name} from comparison`}
                  className="text-[#627068] hover:text-[#101814] cursor-pointer"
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
            className="inline-flex h-10 items-center rounded-full bg-[#1F4532] px-5 text-xs font-medium text-white transition-colors hover:bg-[#173628]"
          >
            Compare ({selected.length})
          </Link>
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear comparison selection"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#5B6860] hover:bg-[#F2F5F0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}