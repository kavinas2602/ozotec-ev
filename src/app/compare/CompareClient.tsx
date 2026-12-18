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
        ? 'border-[#1F4532] bg-white text-[#1F4532] ring-2 ring-[#1F4532]/10'
        : 'border-[#DCE5D8] bg-[#F5F8F3] text-[#355444] hover:border-[#1F4532]/40 hover:bg-white'
      : tone === 'empty'
        ? open
          ? 'border-[#1F4532] bg-white text-[#101814] ring-2 ring-[#1F4532]/10'
          : 'border-[#CFD9CB] bg-white text-[#3E4C44] shadow-[0_2px_8px_-4px_rgba(16,24,20,0.12)] hover:border-[#1F4532]/50'
        : open
          ? 'border-[#1F4532] bg-white text-[#101814] ring-2 ring-[#1F4532]/10'
          : 'border-[#CFD9CB] bg-white text-[#101814] shadow-[0_1px_3px_rgba(16,24,20,0.05)] hover:border-[#1F4532]/45';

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
        className={`flex w-full min-w-0 items-center justify-between gap-1.5 rounded-xl border transition-all duration-150 cursor-pointer ${
          tone === 'subtle'
            ? 'px-2.5 sm:px-3 py-1.5 text-[11px] font-medium'
            : 'px-2.5 sm:px-3 py-2 text-[12px] sm:text-[13px] font-medium'
        } ${triggerStyles}`}
      >
        <span className="truncate">{activeOption?.label ?? placeholder}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#5B6B62] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1F4532]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-[calc(100%+6px)] ${alignClass} w-[210px] max-w-[calc(100vw-2rem)] sm:w-full sm:min-w-[205px] max-h-64 overflow-y-auto rounded-2xl border border-[#D8E2D4] bg-white/95 p-1.5 shadow-[0_18px_40px_-14px_rgba(16,24,20,0.22)] backdrop-blur-md`}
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
                className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EAF1E7] text-[#1F4532]'
                    : 'text-[#222F28] hover:bg-[#F3F6F1]'
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-[12px] sm:text-[13px] ${
                      isSelected ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {opt.label}
                  </span>
                  {opt.meta && (
                    <span className="block truncate text-[10px] sm:text-[11px] font-normal tabular-nums text-[#67766E]">
                      {opt.meta}
                    </span>
                  )}
                </span>

                <span
                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    isSelected ? 'bg-[#1F4532] text-white' : 'text-transparent'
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
    id: 'bheem-lite',
    slug: 'bheem-lite',
    name: 'Bheem Lite',
    tagline: 'Everyday electric utility.',
    imageUrl: null,
    specs: {
      madeFor: 'Utility riding',
      idcRange: '—',
      battery: 'Smart Fixed',
      topSpeed: '—',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '₹1,05,490',
    },
    variants: [{ id: 'smart-fixed', label: 'Smart Fixed', specs: {} }],
  },
  {
    id: 'bheem-q7',
    slug: 'bheem-q7',
    name: 'Bheem Q7',
    tagline: 'Higher-capacity utility riding.',
    imageUrl: null,
    specs: {
      madeFor: 'Utility riding',
      idcRange: '—',
      battery: 'Smart Fixed',
      topSpeed: '—',
      chargingTime: '—',
      ratedLoad: '—',
      rideModes: '—',
      startingMrp: '₹1,44,990',
    },
    variants: [{ id: 'smart-fixed', label: 'Smart Fixed', specs: {} }],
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

export default function CompareClient() {
  const isMobile = useSyncExternalStore(
    subscribeIsMobile,
    getIsMobileSnapshot,
    getIsMobileServerSnapshot
  );
  const maxVisibleSlots = isMobile ? 2 : 3;

  const [vehicles, setVehicles] = useState<CompareVehicle[]>(FALLBACK_VEHICLES);
  const [loading, setLoading] = useState<boolean>(Boolean(VEHICLES_API_URL));

  // Preserve all 3 slots in state so resizing mobile <-> desktop keeps the 3rd pick
  const [slots, setSlots] = useState<(SlotSelection | null)[]>([
    { slug: 'bheem', variantId: 'smart-fixed' },
    null,
    null,
  ]);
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
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#101814]">
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 pt-8 pb-20 sm:pt-14 sm:pb-24">
        {/* ===============================================================
            1. EDITORIAL HEADER
           =============================================================== */}
        <header>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#355444]">
            A little clarity goes a long way
          </p>

          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-[58px] font-medium tracking-[-0.03em] leading-[1.04] text-[#101814]">
            Your choices.
            <span className="block text-[#677B69]">Side by side.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-[15px] text-[#56635C]">
            Compare a single configuration or up to {maxVisibleSlots} vehicles
            and variants side by side.
          </p>
        </header>

        {/* ===============================================================
            2. DIFFERENCES TOGGLE & COUNT BAR
           =============================================================== */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAE2] pb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              role="switch"
              aria-checked={onlyDifferences}
              onClick={() => setOnlyDifferences((prev) => !prev)}
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                onlyDifferences
                  ? 'border-[#1F4532] bg-[#1F4532]'
                  : 'border-[#C5D1C1] bg-[#E8EFE5]'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
                  onlyDifferences ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <div className="text-xs sm:text-[13px] font-medium text-[#2A362F]">
              <span>Show differences only</span>
              {onlyDifferences && selectedCount < 2 && (
                <span className="block sm:inline sm:ml-2 text-[11px] font-normal text-[#6E7C74]">
                  (select 2+ to filter)
                </span>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-[13px] tabular-nums text-[#5B6860]">
            {selectedCount} of {maxVisibleSlots} selected
          </p>
        </div>

        {/* ===============================================================
            3. SOFT SAGE SELECTOR STAGE (No overflow-hidden so menus float)
           =============================================================== */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 rounded-2xl border border-[#E2E8DF] bg-[#F2F5F0]">
          {/* Intro Column — Desktop only */}
          <div className="hidden lg:flex flex-col justify-center p-7 border-r border-[#E2E8DF] rounded-l-[15px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
              Your next ride
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-[-0.02em] text-[#101814]">
              Find your fit.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#5E6C64]">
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
                ? 'border-r border-[#E2E8DF] rounded-l-[15px] lg:rounded-none'
                : idx === 1
                  ? 'md:border-r md:border-[#E2E8DF] rounded-r-[15px] md:rounded-none'
                  : 'rounded-r-[15px]';

            return (
              <div
                key={idx}
                className={`${
                  idx === 2 ? 'hidden md:flex' : 'flex'
                } ${cellBorderAndRadius} min-w-0 flex-col justify-between p-2.5 sm:p-4 lg:p-5 min-h-[255px] sm:min-h-[290px] bg-white/45`}
              >
                {vehicle && activeVariant ? (
                  <>
                    <div className="min-w-0 space-y-2">
                      {/* Model Custom Dropdown + Remove button */}
                      <div className="flex items-center gap-1.5 sm:gap-2">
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
                          className="inline-flex h-8 w-8 sm:h-[38px] sm:w-[38px] shrink-0 items-center justify-center rounded-xl border border-[#DCE4D8] bg-white text-[#5B6860] shadow-[0_1px_2px_rgba(16,24,20,0.04)] transition-colors hover:border-[#1F4532]/40 hover:bg-[#F5F8F3] hover:text-[#101814] cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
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
                    <div className="my-3.5 sm:my-4 flex h-24 sm:h-28 items-center justify-center">
                      {loading && !previewImage ? (
                        <Loader2 className="h-5 w-5 animate-spin text-[#1F4532]/50" />
                      ) : previewImage ? (
                        <img
                          src={previewImage}
                          alt={`${vehicle.name} ${activeVariant.label}`}
                          className="max-h-full max-w-full object-contain drop-shadow-[0_12px_16px_rgba(20,40,30,0.14)]"
                        />
                      ) : (
                        <div className="flex h-20 sm:h-24 w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#E8EFE5]/75 to-[#F4F7F2]/60 px-2 text-center">
                          <span className="max-w-full truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                            {vehicle.name}
                          </span>
                          <span className="mt-0.5 max-w-full truncate text-[10px] text-[#7A8880]">
                            {activeVariant.label}
                          </span>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/vehicles/${vehicle.slug}`}
                      className="inline-flex max-w-full items-center gap-1 text-[11px] sm:text-xs font-medium text-[#1F4532] underline underline-offset-4 decoration-[#1F4532]/40 hover:decoration-[#1F4532]"
                    >
                      <span className="truncate">Explore {vehicle.name}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </Link>
                  </>
                ) : (
                  <div className="flex h-full min-w-0 flex-col items-center justify-center text-center py-4 sm:py-6">
                    <span className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#E3EBE0] text-[#1F4532]">
                      <SlidersHorizontal className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-xs font-semibold text-[#101814]">
                      Add a vehicle
                    </p>

                    <div className="mt-3 w-full min-w-0">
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

        {/* ===============================================================
            4. CLEAN FLAT HORIZONTAL-LINE COMPARISON TABLE (Zero overflow)
           =============================================================== */}
        <section className="mt-10 sm:mt-14">
          <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#101814]">
            {selectedCount === 1
              ? `${resolvedSelections[0].vehicle.name} specifications`
              : selectedCount > 1
                ? resolvedSelections.map((s) => s.vehicle.name).join(' vs ')
                : 'Specification comparison'}
          </h2>

          {selectedCount === 0 ? (
            <p className="mt-6 border-t border-[#E5EAE2] pt-6 text-sm text-[#647169]">
              Select at least one vehicle above to view specifications.
            </p>
          ) : (
            <table className="mt-5 w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D5DDD2]">
                  <th
                    scope="col"
                    className="w-[32%] sm:w-[200px] lg:w-[240px] py-3 pr-2 sm:py-3.5 sm:pr-6 align-top text-[12px] sm:text-sm font-semibold text-[#101814]"
                  >
                    Feature
                  </th>
                  {resolvedSelections.map((sel) => (
                    <th
                      key={`${sel.slotIdx}-${sel.vehicle.slug}-${sel.variant.id}`}
                      scope="col"
                      className="py-3 pr-2 sm:py-3.5 sm:pr-6 align-top text-[12px] sm:text-sm font-semibold text-[#101814] break-words"
                    >
                      <span>{sel.vehicle.name}</span>
                      <span className="mt-0.5 block text-[10px] sm:text-[11px] font-normal leading-snug text-[#647169] break-words">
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
                      className="py-8 text-xs sm:text-sm text-[#647169]"
                    >
                      All specifications match across the selected
                      configurations.
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((row) => (
                    <tr
                      key={row.key}
                      className="border-b border-[#E6EBE4] transition-colors hover:bg-[#F7FAF5]"
                    >
                      <th
                        scope="row"
                        className="py-3 pr-2 sm:py-3.5 sm:pr-6 align-top text-[12px] sm:text-sm font-normal text-[#1F2924] break-words"
                      >
                        {row.label}
                      </th>
                      {resolvedSelections.map((sel) => (
                        <td
                          key={`${sel.slotIdx}-${row.key}`}
                          className="py-3 pr-2 sm:py-3.5 sm:pr-6 align-top text-[12px] sm:text-sm font-normal tabular-nums text-[#2A352F] break-words"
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