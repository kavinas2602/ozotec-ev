'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Loader2,
  SlidersHorizontal,
  X,
} from 'lucide-react';

// Optional: set in .env.local when Ozotec's backend API is ready
const VEHICLES_API_URL = process.env.NEXT_PUBLIC_VEHICLES_API_URL ?? '';

export type CompareVehicleSpecs = Record<string, unknown>;

export interface CompareVariant {
  id: string;
  label: string;
  imageUrl?: string | null;
  specs: Partial<CompareVehicleSpecs>;
}

export interface CompareVehicle {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  imageUrl?: string | null;
  specs: CompareVehicleSpecs;
  variants?: CompareVariant[];
  // Also accepts backend arrays named `configurations`
  configurations?: CompareVariant[];
}

interface SlotSelection {
  slug: string;
  variantId: string;
}

interface ResolvedSelection {
  slotIdx: number;
  vehicle: CompareVehicle;
  variant: CompareVariant;
  specs: CompareVehicleSpecs;
}

interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomSelectProps {
  ariaLabel: string;
  value: string;
  placeholder: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  tone?: 'primary' | 'subtle' | 'empty';
  alignClass?: string;
}

function CustomSelect({
  ariaLabel,
  value,
  placeholder,
  options,
  onChange,
  tone = 'primary',
  alignClass = 'left-0',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activeOption = options.find(
    (opt) => opt.value.toLowerCase() === value.toLowerCase()
  );

  const triggerStyles =
    tone === 'subtle'
      ? open
        ? 'border-[#1d222b] dark:border-[#9bc5ef] bg-white dark:bg-black text-[#1d222b] dark:text-[#9bc5ef] ring-2 ring-[#1d222b]/10 dark:ring-[#9bc5ef]/20'
        : 'border-[#d4d8df] dark:border-white/30 bg-[#f4f5f7] dark:bg-neutral-950 text-[#1d222b] dark:text-white hover:border-[#1d222b]/40 dark:hover:border-[#9bc5ef] hover:bg-white dark:hover:bg-black'
      : tone === 'empty'
        ? open
          ? 'border-[#1d222b] dark:border-[#9bc5ef] bg-white dark:bg-black text-[#1d222b] dark:text-white ring-2 ring-[#1d222b]/10 dark:ring-[#9bc5ef]/20'
          : 'border-[#c8cdd6] dark:border-white/30 bg-white dark:bg-neutral-950 text-[#1d222b] dark:text-white shadow-[0_2px_8px_-4px_rgba(29,34,43,0.12)] hover:border-[#1d222b]/50 dark:hover:border-[#9bc5ef]'
        : open
          ? 'border-[#1d222b] dark:border-[#9bc5ef] bg-white dark:bg-black text-[#1d222b] dark:text-white ring-2 ring-[#1d222b]/10 dark:ring-[#9bc5ef]/20'
          : 'border-[#c8cdd6] dark:border-white/30 bg-white dark:bg-neutral-950 text-[#1d222b] dark:text-white shadow-[0_1px_3px_rgba(29,34,43,0.05)] hover:border-[#1d222b]/45 dark:hover:border-[#9bc5ef]';

  return (
    <div
      ref={rootRef}
      className={`relative min-w-0 flex-1 ${open ? 'z-40' : 'z-10'}`}
    >
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-xl border transition-all duration-150 cursor-pointer ${
          tone === 'subtle'
            ? 'px-3.5 py-2.5 text-xs sm:text-sm font-medium'
            : 'px-3.5 py-2.5 text-sm sm:text-[15px] font-medium'
        } ${triggerStyles}`}
      >
        <span className="truncate">{activeOption?.label ?? placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-neutral-500 dark:text-white transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1d222b] dark:text-[#9bc5ef]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-[calc(100%+6px)] ${alignClass} w-[230px] max-w-[calc(100vw-2rem)] sm:w-full sm:min-w-[220px] max-h-72 overflow-y-auto rounded-2xl border border-[#d4d8df] dark:border-2 dark:border-white/30 bg-white/95 dark:bg-black p-1.5 shadow-[0_18px_40px_-14px_rgba(29,34,43,0.22)] backdrop-blur-md`}
        >
          {options.map((opt) => {
            const isSelected =
              opt.value.toLowerCase() === value.toLowerCase() && Boolean(value);

            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#e6e8ec] dark:bg-[#1d222b] text-[#1d222b] dark:text-[#9bc5ef]'
                    : 'text-[#1d222b] dark:text-white hover:bg-[#f4f5f7] dark:hover:bg-white/10'
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-sm ${
                      isSelected ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {opt.label}
                  </span>
                  {opt.meta && (
                    <span className="block truncate text-xs font-normal tabular-nums text-neutral-500 dark:text-white/80">
                      {opt.meta}
                    </span>
                  )}
                </span>

                <span
                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    isSelected
                      ? 'bg-[#1d222b] dark:bg-[#9bc5ef] text-white dark:text-[#1d222b]'
                      : 'text-transparent'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Known rows stay pinned at the top in this order; any extra API keys auto-append below.
const PREFERRED_ROW_ORDER = [
  'madeFor',
  'idcRange',
  'battery',
  'topSpeed',
  'chargingTime',
  'ratedLoad',
  'rideModes',
  'startingMrp',
];

const LABEL_OVERRIDES: Record<string, string> = {
  madeFor: 'Made for',
  idcRange: 'IDC range',
  battery: 'Battery',
  topSpeed: 'Top speed',
  chargingTime: 'Standard charging',
  ratedLoad: 'Rated load',
  rideModes: 'Ride modes',
  startingMrp: 'Starting MRP',
};

const ACRONYMS = new Set([
  'idc',
  'mrp',
  'ip',
  'abs',
  'cbs',
  'bms',
  'lfp',
  'nmc',
  'led',
  'lcd',
  'tft',
  'usb',
  'gps',
  'ota',
  'rpm',
  'kw',
  'kwh',
  'ev',
  'dc',
  'ac',
  'emi',
  'rto',
]);

function formatSpecLabel(key: string): string {
  if (LABEL_OVERRIDES[key]) return LABEL_OVERRIDES[key];
  if (key.includes(' ')) return key.trim();

  const words = key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/);

  return words
    .map((word, index) => {
      const lower = word.toLowerCase();
      if (ACRONYMS.has(lower)) return lower.toUpperCase();
      return index === 0
        ? lower.charAt(0).toUpperCase() + lower.slice(1)
        : lower;
    })
    .join(' ');
}

function formatSpecValue(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) {
    const clean = value
      .filter((item) => typeof item === 'string' || typeof item === 'number')
      .map((item) => String(item).trim())
      .filter(Boolean);
    return clean.length > 0 ? clean.join(', ') : '—';
  }
  if (typeof value === 'object') return '—';
  const text = String(value).trim();
  return text || '—';
}

// Fallback data used only while NEXT_PUBLIC_VEHICLES_API_URL is unset or unreachable.
const FALLBACK_VEHICLES: CompareVehicle[] = [
  {
    id: 'flio-pro',
    slug: 'flio-pro',
    name: 'Flio Pro',
    tagline: 'Your everyday, electrified.',
    imageUrl: null,
    specs: {
      madeFor: 'Everyday riding',
      idcRange: '50–300 km',
      battery: 'Graphene 48V',
      topSpeed: '25 / 55 km/h',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '₹51,500',
    },
    variants: [
      {
        id: 'graphene-48v',
        label: 'Flio Pro V2 · Graphene 48V',
        specs: {},
      },
    ],
  },
  {
    id: 'flio-max',
    slug: 'flio-max',
    name: 'Flio Max',
    tagline: 'More room for everyday life.',
    imageUrl: null,
    specs: {
      madeFor: 'Everyday riding',
      idcRange: '50–300 km',
      battery: 'Graphene 60V',
      topSpeed: 'Up to 55 km/h',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '₹75,000',
    },
    variants: [{ id: 'graphene-60v', label: 'Graphene 60V', specs: {} }],
  },
  {
    id: 'flio-neo',
    slug: 'flio-neo',
    name: 'Flio Neo',
    tagline: 'Easy everyday mobility.',
    imageUrl: null,
    specs: {
      madeFor: 'Everyday riding',
      idcRange: '—',
      battery: 'Graphene 60V',
      topSpeed: '—',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '₹75,000',
    },
    variants: [{ id: 'graphene-60v', label: 'Graphene 60V', specs: {} }],
  },
  {
    id: 'bheem',
    slug: 'bheem',
    name: 'Bheem',
    tagline: 'Built to carry your day.',
    imageUrl: null,
    specs: {
      madeFor: 'Utility riding',
      idcRange: '215 km',
      battery: '4 kWh LFP',
      topSpeed: '65 km/h',
      chargingTime: '4–6 hours',
      ratedLoad: '200 kg',
      rideModes: '4 modes',
      startingMrp: '—',
    },
    variants: [
      {
        id: 'smart-fixed',
        label: 'Smart Fixed (4 kWh LFP)',
        specs: {},
      },
    ],
  },
  {
    id: 'bheem-2',
    slug: 'bheem-2',
    name: 'Bheem 2',
    tagline: 'Built to carry more.',
    imageUrl: null,
    specs: {
      madeFor: 'Utility riding',
      idcRange: '—',
      battery: 'Smart Fixed',
      topSpeed: '—',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '—',
    },
    variants: [
      {
        id: 'smart-fixed',
        label: 'Smart Fixed',
        specs: {},
      },
    ],
  },
];

// Hydration-safe breakpoint hook: 2 columns below 768px, 3 columns at 768px+
const MOBILE_MEDIA_QUERY = '(max-width: 767px)';

function subscribeIsMobile(callback: () => void) {
  const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getIsMobileSnapshot() {
  return window.matchMedia(MOBILE_MEDIA_QUERY).matches;
}

function getIsMobileServerSnapshot() {
  return false;
}

function getVariants(vehicle: CompareVehicle): CompareVariant[] {
  const list = vehicle.variants ?? vehicle.configurations ?? [];
  if (list.length > 0) return list;
  return [{ id: 'standard', label: 'Standard', specs: {} }];
}

function mergeSpecs(
  vehicle: CompareVehicle,
  variant: CompareVariant
): CompareVehicleSpecs {
  const merged: CompareVehicleSpecs = { ...vehicle.specs };
  for (const [key, value] of Object.entries(variant.specs ?? {})) {
    if (value !== undefined) {
      merged[key] = value;
    }
  }
  return merged;
}

function parseSlotToken(token: string): SlotSelection {
  const [rawSlug, ...rest] = token.split(':');
  return {
    slug: rawSlug.trim().toLowerCase(),
    variantId: rest.join(':').trim().toLowerCase(),
  };
}

export default function ComparePage() {
  const isMobile = useSyncExternalStore(
    subscribeIsMobile,
    getIsMobileSnapshot,
    getIsMobileServerSnapshot
  );
  const maxVisibleSlots = 3;

  const [vehicles, setVehicles] = useState<CompareVehicle[]>(FALLBACK_VEHICLES);
  const [loading, setLoading] = useState<boolean>(Boolean(VEHICLES_API_URL));

  // Read ?models= on initial client render so default 'bheem' never overwrites the URL
  const [slots, setSlots] = useState<(SlotSelection | null)[]>(() => {
    if (typeof window !== 'undefined') {
      const raw = new URLSearchParams(window.location.search).get('models');
      if (raw) {
        const parsed = raw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 3)
          .map(parseSlotToken);

        return [parsed[0] ?? null, parsed[1] ?? null, parsed[2] ?? null];
      }
    }
    return [{ slug: 'bheem', variantId: 'smart-fixed' }, null, null];
  });
  const [onlyDifferences, setOnlyDifferences] = useState<boolean>(false);
  const [urlHydrated, setUrlHydrated] = useState<boolean>(false);
  const findVehicle = useCallback(
    (slug: string) =>
      vehicles.find((v) => v.slug.toLowerCase() === slug.toLowerCase()) ?? null,
    [vehicles]
  );

  // 1. Read ?models=bheem or ?models=bheem:smart-fixed,flio-max:graphene-60v
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = new URLSearchParams(window.location.search).get('models');

    if (raw) {
      const parsed = raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3)
        .map(parseSlotToken);

      setSlots([parsed[0] ?? null, parsed[1] ?? null, parsed[2] ?? null]);
    }
    setUrlHydrated(true);
  }, []);

  // 2. Fetch live vehicles + variants when NEXT_PUBLIC_VEHICLES_API_URL is set
  useEffect(() => {
    if (!VEHICLES_API_URL) return;
    const controller = new AbortController();

    async function loadVehicles() {
      try {
        setLoading(true);
        const res = await fetch(VEHICLES_API_URL, {
          signal: controller.signal,
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;

        const json = await res.json();
        const list: CompareVehicle[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.models)
            ? json.models
            : [];

        if (list.length > 0) {
          setVehicles(list);
          setSlots((prev) => {
            const mapped = prev.map((slot) => {
              if (!slot) return null;
              const match = list.find(
                (v) => v.slug.toLowerCase() === slot.slug.toLowerCase()
              );
              if (!match) return null;
              const vList = getVariants(match);
              const foundVar =
                vList.find(
                  (x) => x.id.toLowerCase() === slot.variantId.toLowerCase()
                ) ?? vList[0];
              return { slug: match.slug, variantId: foundVar.id };
            });

            if (mapped.some(Boolean)) return mapped;
            const first = list[0];
            return [
              { slug: first.slug, variantId: getVariants(first)[0].id },
              null,
              null,
            ];
          });
        }
      } catch {
        // Keep fallback silently if API is unreachable
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadVehicles();
    return () => controller.abort();
  }, []);

  // 3. Ensure every filled slot maps to a valid variant ID
  useEffect(() => {
    setSlots((prev) => {
      let changed = false;
      const next = prev.map((slot) => {
        if (!slot) return null;
        const vehicle = findVehicle(slot.slug);
        if (!vehicle) return slot;
        const vList = getVariants(vehicle);
        const exists = vList.some(
          (x) => x.id.toLowerCase() === slot.variantId.toLowerCase()
        );
        if (!slot.variantId || !exists) {
          changed = true;
          return { slug: vehicle.slug, variantId: vList[0].id };
        }
        return slot;
      });
      return changed ? next : prev;
    });
  }, [findVehicle, urlHydrated]);

  // 4. Sync selection to URL for sharing
  useEffect(() => {
    if (!urlHydrated || typeof window === 'undefined') return;
    const active = slots
      .filter((s): s is SlotSelection => s !== null && Boolean(s.slug))
      .map((s) => (s.variantId ? `${s.slug}:${s.variantId}` : s.slug));

    const url = new URL(window.location.href);
    if (active.length > 0) {
      url.searchParams.set('models', active.join(','));
    } else {
      url.searchParams.delete('models');
    }
    window.history.replaceState({}, '', url.toString());
  }, [slots, urlHydrated]);

  const modelOptions = useMemo<SelectOption[]>(
    () =>
      vehicles.map((v) => {
        const price = formatSpecValue(v.specs.startingMrp);
        const madeFor = formatSpecValue(v.specs.madeFor);
        return {
          value: v.slug,
          label: v.name,
          meta:
            price !== '—'
              ? `From ${price}`
              : madeFor !== '—'
                ? madeFor
                : undefined,
        };
      }),
    [vehicles]
  );

  const visibleSlots = useMemo(
    () => slots.slice(0, maxVisibleSlots),
    [slots, maxVisibleSlots]
  );

  const resolvedSelections = useMemo<ResolvedSelection[]>(() => {
    const out: ResolvedSelection[] = [];
    visibleSlots.forEach((slot, slotIdx) => {
      if (!slot) return;
      const vehicle = findVehicle(slot.slug);
      if (!vehicle) return;
      const vList = getVariants(vehicle);
      const variant =
        vList.find((x) => x.id.toLowerCase() === slot.variantId.toLowerCase()) ??
        vList[0];
      out.push({
        slotIdx,
        vehicle,
        variant,
        specs: mergeSpecs(vehicle, variant),
      });
    });
    return out;
  }, [visibleSlots, findVehicle]);

  const selectedCount = resolvedSelections.length;

  const handleModelChange = (slotIdx: number, slug: string) => {
    setSlots((prev) => {
      const next = [...prev];
      if (!slug) {
        next[slotIdx] = null;
        return next;
      }

      const vehicle = findVehicle(slug);
      if (!vehicle) return prev;

      const vList = getVariants(vehicle);
      const takenVariantIds = new Set(
        next
          .filter(
            (s, i): s is SlotSelection =>
              i !== slotIdx &&
              s !== null &&
              s.slug.toLowerCase() === slug.toLowerCase()
          )
          .map((s) => s.variantId.toLowerCase())
      );

      const availableVariant =
        vList.find((v) => !takenVariantIds.has(v.id.toLowerCase())) ?? vList[0];

      next[slotIdx] = { slug: vehicle.slug, variantId: availableVariant.id };
      return next;
    });
  };

  const handleVariantChange = (slotIdx: number, variantId: string) => {
    setSlots((prev) => {
      const current = prev[slotIdx];
      if (!current) return prev;
      const next = [...prev];
      next[slotIdx] = { ...current, variantId };
      return next;
    });
  };

  const clearSlot = (slotIdx: number) => handleModelChange(slotIdx, '');

  const visibleRows = useMemo(() => {
    // Collect every key returned across all selected vehicles/variants
    const keySet = new Set<string>();
    resolvedSelections.forEach((sel) => {
      Object.keys(sel.specs).forEach((key) => keySet.add(key));
    });

    // Put known rows first; keep any new API keys in the order they arrive
    const orderedKeys = Array.from(keySet).sort((a, b) => {
      const idxA = PREFERRED_ROW_ORDER.indexOf(a);
      const idxB = PREFERRED_ROW_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

    return orderedKeys
      .map((key) => ({ key, label: formatSpecLabel(key) }))
      .filter((row) => {
        const values = resolvedSelections.map((sel) =>
          formatSpecValue(sel.specs[row.key])
        );
        if (values.length > 0 && values.every((val) => val === '—')) {
          return false;
        }
        if (!onlyDifferences || selectedCount < 2) {
          return true;
        }
        return new Set(values.map((v) => v.toLowerCase())).size > 1;
      });
  }, [resolvedSelections, onlyDifferences, selectedCount]);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-[#1d222b] dark:text-white transition-colors duration-200">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pt-14 sm:pb-28">
        {/* 1. Editorial Header */}
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3e6f9e] dark:text-[#9bc5ef]">
            A little clarity goes a long way
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.02] text-[#1d222b] dark:text-white">
            Your choices.
            <span className="block text-[#3e6f9e] dark:text-[#9bc5ef]">
              Side by side.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-[15px] sm:text-lg leading-relaxed text-[#1d222b]/70 dark:text-white/80">
            Compare a single configuration or up to {maxVisibleSlots} vehicles
            and variants side by side.
          </p>
        </header>

        {/* 2. Differences Toggle & Count Bar */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#e6e8ec] dark:border-white/25 pb-5">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              role="switch"
              aria-checked={onlyDifferences}
              onClick={() => setOnlyDifferences((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                onlyDifferences
                  ? 'border-[#1d222b] dark:border-[#9bc5ef] bg-[#1d222b] dark:bg-[#9bc5ef]'
                  : 'border-[#c8cdd6] dark:border-white/30 bg-[#e6e8ec] dark:bg-black'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                  onlyDifferences
                    ? 'translate-x-6 dark:bg-[#1d222b]'
                    : 'translate-x-1'
                }`}
              />
            </button>
            <div className="text-sm sm:text-[15px] font-medium text-[#1d222b] dark:text-white">
              <span>Show differences only</span>
              {onlyDifferences && selectedCount < 2 && (
                <span className="block sm:inline sm:ml-2 text-xs sm:text-sm font-normal text-neutral-500 dark:text-white/80">
                  (select 2+ to filter)
                </span>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-[15px] tabular-nums text-[#1d222b]/70 dark:text-white/80">
            {selectedCount} of {maxVisibleSlots} selected
          </p>
        </div>

        {/* 3. Selector Stage (no overflow-hidden so menus float) */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 rounded-3xl border border-[#d4d8df] dark:border-2 dark:border-white/30 bg-[#e6e8ec] dark:bg-black">
          {/* Intro Column — Desktop only */}
          <div className="hidden lg:flex flex-col justify-center p-8 border-r border-[#d4d8df] dark:border-white/25 rounded-l-[23px]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3e6f9e] dark:text-[#9bc5ef]">
              Your next ride
            </p>
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.025em] leading-[1.1] text-[#1d222b] dark:text-white">
              Find your fit.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#1d222b]/70 dark:text-white/80">
              Different configurations.
              <br />
              One informed decision.
            </p>
          </div>

          {/* Model + Variant Picker Columns */}
          {slots.map((slot, idx) => {
            const vehicle = slot ? findVehicle(slot.slug) : null;
            const vList = vehicle ? getVariants(vehicle) : [];
            const activeVariant =
              vehicle && slot
                ? (vList.find(
                    (x) => x.id.toLowerCase() === slot.variantId.toLowerCase()
                  ) ?? vList[0])
                : null;

            const previewImage =
              activeVariant?.imageUrl || vehicle?.imageUrl || null;

            const variantOptions: SelectOption[] = vehicle
              ? vList.map((v) => {
                  const merged = mergeSpecs(vehicle, v);
                  const idcRange = formatSpecValue(merged.idcRange);
                  const startingMrp = formatSpecValue(merged.startingMrp);
                  const metaParts = [
                    idcRange !== '—' ? idcRange : '',
                    startingMrp !== '—' ? startingMrp : '',
                  ].filter(Boolean);
                  return {
                    value: v.id,
                    label: v.label,
                    meta:
                      metaParts.length > 0 ? metaParts.join(' · ') : undefined,
                  };
                })
              : [];

            const alignClass =
              idx === 0
                ? 'left-0'
                : idx === 1
                  ? 'right-0 md:left-0'
                  : 'right-0';

            const cellBorderAndRadius =
              idx === 0
                ? 'border-r border-[#d4d8df] dark:border-white/25 rounded-l-[23px] lg:rounded-none'
                : idx === 1
                  ? 'md:border-r md:border-[#d4d8df] dark:md:border-white/25 rounded-r-[23px] md:rounded-none'
                  : 'rounded-r-[23px]';

            return (
              <div
                key={idx}
                className={`${
                  idx === 2 ? 'hidden md:flex' : 'flex'
                } ${cellBorderAndRadius} min-w-0 flex-col justify-between p-4 sm:p-5 lg:p-6 min-h-[290px] sm:min-h-[330px] bg-white/60 dark:bg-black`}
              >
                {vehicle && activeVariant ? (
                  <>
                    <div className="min-w-0 space-y-2.5">
                      {/* Model Custom Dropdown + Remove button */}
                      <div className="flex items-center gap-2">
                        <CustomSelect
                          ariaLabel={`Select model ${idx + 1}`}
                          value={vehicle.slug}
                          placeholder="Choose model"
                          options={modelOptions}
                          onChange={(slug) => handleModelChange(idx, slug)}
                          tone="primary"
                          alignClass={alignClass}
                        />

                        <button
                          type="button"
                          onClick={() => clearSlot(idx)}
                          aria-label={`Remove ${vehicle.name}`}
                          className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border border-[#d4d8df] dark:border-white/30 bg-white dark:bg-neutral-950 text-[#1d222b]/70 dark:text-white shadow-[0_1px_2px_rgba(29,34,43,0.04)] transition-colors hover:border-[#1d222b]/40 dark:hover:border-[#9bc5ef] hover:bg-[#e6e8ec] dark:hover:bg-white/10 hover:text-[#1d222b] dark:hover:text-[#9bc5ef] cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Variant Custom Dropdown */}
                      <CustomSelect
                        ariaLabel={`Select variant for ${vehicle.name}`}
                        value={activeVariant.id}
                        placeholder="Choose variant"
                        options={variantOptions}
                        onChange={(variantId) =>
                          handleVariantChange(idx, variantId)
                        }
                        tone="subtle"
                        alignClass={alignClass}
                      />
                    </div>

                    {/* Clean Image Stage */}
                    <div className="my-5 flex h-28 sm:h-32 items-center justify-center">
                      {loading && !previewImage ? (
                        <Loader2 className="h-6 w-6 animate-spin text-[#3e6f9e] dark:text-[#9bc5ef]" />
                      ) : previewImage ? (
                        <img
                          src={previewImage}
                          alt={`${vehicle.name} ${activeVariant.label}`}
                          className="max-h-full max-w-full object-contain drop-shadow-[0_12px_16px_rgba(29,34,43,0.14)]"
                        />
                      ) : (
                        <div className="flex h-24 sm:h-28 w-full flex-col items-center justify-center rounded-2xl border border-transparent dark:border-white/20 bg-gradient-to-b from-[#e6e8ec] to-[#f4f5f7] dark:from-neutral-900 dark:to-black px-3 text-center">
                          <span className="max-w-full truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#3e6f9e] dark:text-[#9bc5ef]">
                            {vehicle.name}
                          </span>
                          <span className="mt-1 max-w-full truncate text-xs text-[#1d222b]/70 dark:text-white/80">
                            {activeVariant.label}
                          </span>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/vehicles/${vehicle.slug}`}
                      className="inline-flex max-w-full items-center gap-1.5 text-sm font-medium text-[#1d222b] dark:text-[#9bc5ef] underline underline-offset-4 decoration-[#1d222b]/30 dark:decoration-[#9bc5ef]/50 hover:decoration-[#1d222b] dark:hover:decoration-[#9bc5ef]"
                    >
                      <span className="truncate">Explore {vehicle.name}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </>
                ) : (
                  <div className="flex h-full min-w-0 flex-col items-center justify-center text-center py-6 transition-transform duration-300 hover:scale-[1.03]">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#d4d8df]/70 dark:bg-neutral-900 dark:border dark:border-white/25 text-[#1d222b] dark:text-[#9bc5ef]">
                      <SlidersHorizontal className="h-5 w-5" />
                    </span>
                    <p className="mt-3 text-sm font-semibold text-[#1d222b] dark:text-white">
                      Add a vehicle
                    </p>

                    <div className="mt-4 w-full min-w-0">
                      <CustomSelect
                        ariaLabel={`Choose vehicle ${idx + 1}`}
                        value=""
                        placeholder="Choose a model"
                        options={modelOptions}
                        onChange={(slug) => handleModelChange(idx, slug)}
                        tone="empty"
                        alignClass={alignClass}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 4. Flat Horizontal-Line Comparison Table */}
        <section className="mt-14 sm:mt-16">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-[#1d222b] dark:text-white">
            {selectedCount === 1
              ? `${resolvedSelections[0].vehicle.name} specifications`
              : selectedCount > 1
                ? resolvedSelections.map((s) => s.vehicle.name).join(' vs ')
                : 'Specification comparison'}
          </h2>

          {selectedCount === 0 ? (
            <p className="mt-6 border-t border-[#e6e8ec] dark:border-white/25 pt-6 text-base text-[#1d222b]/70 dark:text-white/80">
              Select at least one vehicle above to view specifications.
            </p>
          ) : (
            <table className="mt-6 w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[#c8cdd6] dark:border-white/30">
                  <th
                    scope="col"
                    className="w-[32%] sm:w-[220px] lg:w-[280px] py-4 pr-3 sm:pr-6 align-top text-sm sm:text-base font-semibold text-[#1d222b] dark:text-white"
                  >
                    Feature
                  </th>
                  {resolvedSelections.map((sel) => (
                    <th
                      key={`${sel.slotIdx}-${sel.vehicle.slug}-${sel.variant.id}`}
                      scope="col"
                      className="py-4 pr-3 sm:pr-6 align-top text-sm sm:text-base font-semibold text-[#3e6f9e] dark:text-[#9bc5ef] break-words"
                    >
                      <span>{sel.vehicle.name}</span>
                      <span className="mt-0.5 block text-xs sm:text-sm font-normal leading-snug text-[#1d222b]/70 dark:text-white/80 break-words">
                        {sel.variant.label}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visibleRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={selectedCount + 1}
                      className="py-10 text-sm sm:text-base text-[#1d222b]/70 dark:text-white/80"
                    >
                      All specifications match across the selected
                      configurations.
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((row) => (
                    <tr
                      key={row.key}
                      className="border-b border-[#e6e8ec] dark:border-white/20 transition-colors hover:bg-[#f4f5f7] dark:hover:bg-white/5"
                    >
                      <th
                        scope="row"
                        className="py-4 pr-3 sm:pr-6 align-top text-sm sm:text-[15px] font-normal text-[#1d222b]/70 dark:text-white/80 break-words"
                      >
                        {row.label}
                      </th>
                      {resolvedSelections.map((sel) => (
                        <td
                          key={`${sel.slotIdx}-${row.key}`}
                          className="py-4 pr-3 sm:pr-6 align-top text-sm sm:text-[15px] font-medium tabular-nums text-[#1d222b] dark:text-white break-words"
                        >
                          {formatSpecValue(sel.specs[row.key])}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </section>
      </div>
    </div>
  );
}