'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Loader2,
  MapPin,
  Minus,
  Plus,
} from 'lucide-react';

// Optional: set in .env.local when Ozotec's backend APIs are ready.
// When set, requests append ?city=<slug>.
const PRICING_API_URL =
  process.env.NEXT_PUBLIC_PRICING_API_URL ??
  process.env.NEXT_PUBLIC_VEHICLES_API_URL ??
  '';

export type VehicleCategory = 'everyday' | 'utility';
type PriceView = 'full' | 'monthly';

export interface PricingVehicleSpecs {
  madeFor?: string;
  idcRange?: string;
  battery?: string;
  topSpeed?: string;
  ratedLoad?: string;
  chargingTime?: string;
  rideModes?: string;
  startingMrp?: string | number | null;
  onRoadPrice?: string | number | null;
  [key: string]: unknown;
}

export interface PricingVariant {
  id: string;
  label: string;
  imageUrl?: string | null;
  price?: number | string | null;
  onRoadPrice?: number | string | null;
  specs?: Partial<PricingVehicleSpecs>;
  breakdown?: Record<string, string | number | null | undefined>;
}

export interface PricingVehicle {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category?: VehicleCategory;
  imageUrl?: string | null;
  price?: number | string | null;
  onRoadPrice?: number | string | null;
  specs: PricingVehicleSpecs;
  breakdown?: Record<string, string | number | null | undefined>;
  variants?: PricingVariant[];
  configurations?: PricingVariant[];
}

interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface InlineSelectProps {
  ariaLabel: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  variant?: 'ghost' | 'field';
  prefixIcon?: React.ReactNode;
  alignClass?: string;
}

function InlineSelect({
  ariaLabel,
  value,
  options,
  onChange,
  variant = 'field',
  prefixIcon,
  alignClass = 'left-0',
}: InlineSelectProps) {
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

  const active = options.find(
    (opt) => opt.value.toLowerCase() === value.toLowerCase()
  );

  return (
    <div ref={rootRef} className={`relative inline-block ${open ? 'z-40' : 'z-10'}`}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={
          variant === 'ghost'
            ? 'inline-flex items-center gap-1.5 border-b border-[#CBD5C7] pb-1 text-sm font-medium text-[#1F2D25] transition-colors hover:border-[#1F4532] hover:text-[#101814] cursor-pointer'
            : `flex w-full min-w-[200px] items-center justify-between gap-2 rounded-xl border bg-white px-3.5 py-2 text-[13px] font-medium text-[#101814] transition-colors cursor-pointer ${
                open
                  ? 'border-[#1F4532]'
                  : 'border-[#D5DDD2] hover:border-[#1F4532]/50'
              }`
        }
      >
        <span className="inline-flex min-w-0 items-center gap-1.5">
          {prefixIcon && (
            <span className="shrink-0 text-[#4C6155]">{prefixIcon}</span>
          )}
          <span className="truncate">{active?.label ?? value}</span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-[#607067] transition-transform duration-150 ${
            open ? 'rotate-180 text-[#1F4532]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className={`absolute top-[calc(100%+8px)] ${alignClass} min-w-[196px] max-w-[calc(100vw-2rem)] max-h-60 overflow-y-auto rounded-2xl border border-[#DCE4D8] bg-white/95 p-1.5 shadow-[0_16px_38px_-14px_rgba(16,24,20,0.18)] backdrop-blur-md`}
        >
          {options.map((opt) => {
            const isSelected =
              opt.value.toLowerCase() === value.toLowerCase();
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
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EEF3EC] text-[#1F4532]'
                    : 'text-[#222F28] hover:bg-[#F5F8F4]'
                }`}
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-[13px] ${
                      isSelected ? 'font-semibold' : 'font-medium'
                    }`}
                  >
                    {opt.label}
                  </span>
                  {opt.meta && (
                    <span className="block truncate text-[11px] tabular-nums text-[#69786F]">
                      {opt.meta}
                    </span>
                  )}
                </span>
                <Check
                  className={`h-3.5 w-3.5 shrink-0 text-[#1F4532] ${
                    isSelected ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

const CITY_OPTIONS: SelectOption[] = [
  { value: 'coimbatore', label: 'Coimbatore', meta: 'Tamil Nadu' },
  { value: 'chennai', label: 'Chennai', meta: 'Tamil Nadu' },
  { value: 'madurai', label: 'Madurai', meta: 'Tamil Nadu' },
  { value: 'salem', label: 'Salem', meta: 'Tamil Nadu' },
  { value: 'tiruchirappalli', label: 'Tiruchirappalli', meta: 'Tamil Nadu' },
  { value: 'erode', label: 'Erode', meta: 'Tamil Nadu' },
];

const DOWN_PAYMENT_OPTIONS = [10, 20, 30, 40] as const;
const TENURE_OPTIONS = [24, 36, 48] as const;

// Catalogue fallback figures used while live pricing API is not connected.
const FALLBACK_VEHICLES: PricingVehicle[] = [
  {
    id: 'flio-pro',
    slug: 'flio-pro',
    name: 'Flio Pro',
    tagline: 'Your everyday, electrified.',
    category: 'everyday',
    imageUrl: null,
    price: 51500,
    specs: {
      madeFor: 'Everyday riding',
      idcRange: '50–300 km',
      battery: 'Graphene 48V',
      topSpeed: '25 / 55 km/h',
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
    category: 'everyday',
    imageUrl: null,
    price: 75000,
    specs: {
      madeFor: 'Everyday riding',
      idcRange: '50–300 km',
      battery: 'Graphene 60V',
      topSpeed: 'Up to 55 km/h',
      startingMrp: '₹75,000',
    },
    variants: [{ id: 'graphene-60v', label: 'Graphene 60V', specs: {} }],
  },
  {
    id: 'flio-neo',
    slug: 'flio-neo',
    name: 'Flio Neo',
    tagline: 'Easy everyday mobility.',
    category: 'everyday',
    imageUrl: null,
    price: 75000,
    specs: {
      madeFor: 'Everyday riding',
      battery: 'Graphene 60V',
      startingMrp: '₹75,000',
    },
    variants: [{ id: 'graphene-60v', label: 'Graphene 60V', specs: {} }],
  },
  {
    id: 'bheem-lite',
    slug: 'bheem-lite',
    name: 'Bheem Lite',
    tagline: 'Everyday electric utility.',
    category: 'utility',
    imageUrl: null,
    price: 105490,
    specs: {
      madeFor: 'Utility riding',
      battery: 'Smart Fixed',
      startingMrp: '₹1,05,490',
    },
    variants: [{ id: 'smart-fixed', label: 'Smart Fixed', specs: {} }],
  },
  {
    id: 'bheem-q7',
    slug: 'bheem-q7',
    name: 'Bheem Q7',
    tagline: 'Higher-capacity utility riding.',
    category: 'utility',
    imageUrl: null,
    price: 144990,
    specs: {
      madeFor: 'Utility riding',
      battery: 'Smart Fixed',
      startingMrp: '₹1,44,990',
    },
    variants: [{ id: 'smart-fixed', label: 'Smart Fixed', specs: {} }],
  },
  {
    id: 'bheem',
    slug: 'bheem',
    name: 'Bheem',
    tagline: 'Built to carry your day.',
    category: 'utility',
    imageUrl: null,
    price: null,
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
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function formatInr(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

function parseNumericPrice(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '—' || /[–-]\s*₹?\d/.test(trimmed)) return null;
  const digits = trimmed.replace(/[₹,\s]/g, '');
  const parsed = Number(digits);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function formatPriceText(raw: unknown): string {
  const num = parseNumericPrice(raw);
  if (num !== null) return formatInr(num);
  if (typeof raw === 'string') {
    const clean = raw.trim();
    if (clean && clean !== '—') return clean;
  }
  return 'On request';
}

function formatBreakdownLabel(key: string): string {
  if (key.includes(' ')) return key.trim();
  const acronyms = new Set(['rto', 'gst', 'ev', 'mrp', 'emi', 'fame']);
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map((word, idx) => {
      const lower = word.toLowerCase();
      if (acronyms.has(lower)) return lower.toUpperCase();
      return idx === 0
        ? lower.charAt(0).toUpperCase() + lower.slice(1)
        : lower;
    })
    .join(' ');
}

function getVariants(vehicle: PricingVehicle): PricingVariant[] {
  const list = vehicle.variants ?? vehicle.configurations ?? [];
  if (list.length > 0) return list;
  return [{ id: 'standard', label: 'Standard', specs: {} }];
}

function resolveCategory(vehicle: PricingVehicle): VehicleCategory {
  if (vehicle.category === 'everyday' || vehicle.category === 'utility') {
    return vehicle.category;
  }
  const madeFor = String(vehicle.specs.madeFor ?? '').toLowerCase();
  return madeFor.includes('utility') ||
    vehicle.slug.toLowerCase().includes('bheem')
    ? 'utility'
    : 'everyday';
}

function mergeSpecs(
  vehicle: PricingVehicle,
  variant: PricingVariant
): PricingVehicleSpecs {
  const out: PricingVehicleSpecs = { ...vehicle.specs };
  for (const [k, v] of Object.entries(variant.specs ?? {})) {
    if (v !== undefined) out[k] = v;
  }
  return out;
}

function getEffectivePriceRaw(
  vehicle: PricingVehicle,
  variant: PricingVariant,
  mergedSpecs: PricingVehicleSpecs
): unknown {
  return (
    variant.price ??
    variant.specs?.startingMrp ??
    vehicle.price ??
    mergedSpecs.startingMrp ??
    null
  );
}

function getEffectiveOnRoadRaw(
  vehicle: PricingVehicle,
  variant: PricingVariant,
  mergedSpecs: PricingVehicleSpecs
): unknown {
  return (
    variant.onRoadPrice ??
    variant.specs?.onRoadPrice ??
    vehicle.onRoadPrice ??
    mergedSpecs.onRoadPrice ??
    null
  );
}

function getStartingPriceInfo(vehicle: PricingVehicle): {
  primaryRaw: unknown;
  numeric: number | null;
  hasMultiplePrices: boolean;
} {
  const variants = getVariants(vehicle);
  const resolved = variants.map((v) => {
    const merged = mergeSpecs(vehicle, v);
    const onRoad = getEffectiveOnRoadRaw(vehicle, v, merged);
    const base = getEffectivePriceRaw(vehicle, v, merged);
    const raw = parseNumericPrice(onRoad) !== null ? onRoad : base;
    return { raw, numeric: parseNumericPrice(raw) };
  });

  const priced = resolved.filter(
    (item): item is { raw: unknown; numeric: number } => item.numeric !== null
  );

  if (priced.length === 0) {
    return { primaryRaw: resolved[0]?.raw ?? null, numeric: null, hasMultiplePrices: false };
  }

  priced.sort((a, b) => a.numeric - b.numeric);
  const distinctPrices = new Set(priced.map((p) => p.numeric));
  return {
    primaryRaw: priced[0].raw,
    numeric: priced[0].numeric,
    hasMultiplePrices: distinctPrices.size > 1,
  };
}

function cleanText(raw: unknown): string {
  if (raw === null || raw === undefined) return '';
  const str = String(raw).trim();
  return str === '—' ? '' : str;
}

function getMonogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function calculateMonthlyEmi(
  principal: number,
  annualRatePct: number,
  months: number
): number {
  if (principal <= 0 || months <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r <= 0) return principal / months;
  const factor = Math.pow(1 + r, months);
  return (principal * r * factor) / (factor - 1);
}

export default function PricingClient() {
  const detailRef = useRef<HTMLElement>(null);

  const [vehicles, setVehicles] =
    useState<PricingVehicle[]>(FALLBACK_VEHICLES);
  const [loading, setLoading] = useState<boolean>(Boolean(PRICING_API_URL));

  const [family, setFamily] = useState<'all' | VehicleCategory>('all');
  const [view, setView] = useState<PriceView>('full');
  const [city, setCity] = useState<string>('coimbatore');
  const [selectedSlug, setSelectedSlug] = useState<string>('flio-pro');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [urlHydrated, setUrlHydrated] = useState<boolean>(false);

  // Finance assumptions used when viewing or inspecting monthly estimates
  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [tenureMonths, setTenureMonths] = useState<number>(36);
  const [interestRate, setInterestRate] = useState<number>(10.5);

  // 1. Read URL parameters on initial client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('model')?.trim().toLowerCase();
    const variantParam = params.get('variant')?.trim().toLowerCase();
    const cityParam = params.get('city')?.trim().toLowerCase();
    const viewParam = params.get('view')?.trim().toLowerCase();
    const familyParam = params.get('family')?.trim().toLowerCase();

    if (modelParam) setSelectedSlug(modelParam);
    if (variantParam) setSelectedVariantId(variantParam);
    if (cityParam && CITY_OPTIONS.some((c) => c.value === cityParam)) {
      setCity(cityParam);
    }
    if (viewParam === 'monthly' || viewParam === 'full') setView(viewParam);
    if (familyParam === 'everyday' || familyParam === 'utility') {
      setFamily(familyParam);
    }
    setUrlHydrated(true);
  }, []);

  // 2. Fetch live pricing data whenever API URL is configured or city changes
  useEffect(() => {
    if (!PRICING_API_URL) return;
    const controller = new AbortController();

    async function loadPricing() {
      try {
        setLoading(true);
        const endpoint = new URL(PRICING_API_URL, window.location.origin);
        endpoint.searchParams.set('city', city);

        const res = await fetch(endpoint.toString(), {
          signal: controller.signal,
          cache: 'no-store',
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;

        const json = await res.json();
        const list: PricingVehicle[] = Array.isArray(json)
          ? json
          : Array.isArray(json?.models)
            ? json.models
            : [];

        if (list.length > 0) setVehicles(list);
      } catch {
        // Keep fallback silently if API is unreachable
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadPricing();
    return () => controller.abort();
  }, [city]);

  const sortByPrice = useCallback((list: PricingVehicle[]) => {
    return [...list].sort((a, b) => {
      const pA = getStartingPriceInfo(a).numeric ?? Number.POSITIVE_INFINITY;
      const pB = getStartingPriceInfo(b).numeric ?? Number.POSITIVE_INFINITY;
      if (pA !== pB) return pA - pB;
      return a.name.localeCompare(b.name);
    });
  }, []);

  const groups = useMemo(() => {
    const everyday = sortByPrice(
      vehicles.filter((v) => resolveCategory(v) === 'everyday')
    );
    const utility = sortByPrice(
      vehicles.filter((v) => resolveCategory(v) === 'utility')
    );

    const out: { id: VehicleCategory; label: string; items: PricingVehicle[] }[] = [];
    if ((family === 'all' || family === 'everyday') && everyday.length > 0) {
      out.push({ id: 'everyday', label: 'Flio · Everyday', items: everyday });
    }
    if ((family === 'all' || family === 'utility') && utility.length > 0) {
      out.push({ id: 'utility', label: 'Bheem · Utility', items: utility });
    }
    return out;
  }, [vehicles, family, sortByPrice]);

  const visibleFlat = useMemo(
    () => groups.flatMap((g) => g.items),
    [groups]
  );

  const activeVehicle = useMemo(
    () =>
      visibleFlat.find(
        (v) => v.slug.toLowerCase() === selectedSlug.toLowerCase()
      ) ??
      visibleFlat[0] ??
      vehicles[0],
    [visibleFlat, selectedSlug, vehicles]
  );

  const activeVariants = useMemo(
    () => (activeVehicle ? getVariants(activeVehicle) : []),
    [activeVehicle]
  );

  const activeVariant = useMemo(() => {
    if (!activeVariants.length) return null;
    return (
      activeVariants.find(
        (v) => v.id.toLowerCase() === selectedVariantId.toLowerCase()
      ) ?? activeVariants[0]
    );
  }, [activeVariants, selectedVariantId]);

  // 3. Keep URL state synced cleanly for sharing
  useEffect(() => {
    if (!urlHydrated || !activeVehicle || typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('model', activeVehicle.slug);
    url.searchParams.set('city', city);
    url.searchParams.set('view', view);
    if (family === 'all') url.searchParams.delete('family');
    else url.searchParams.set('family', family);
    window.history.replaceState({}, '', url.toString());
  }, [urlHydrated, activeVehicle, city, view, family]);

  const handleRowSelect = (vehicle: PricingVehicle) => {
    setSelectedSlug(vehicle.slug);
    setSelectedVariantId(getVariants(vehicle)[0].id);

    if (typeof window !== 'undefined' && window.innerWidth < 768 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const activeSpecs = useMemo(
    () =>
      activeVehicle && activeVariant
        ? mergeSpecs(activeVehicle, activeVariant)
        : {},
    [activeVehicle, activeVariant]
  );

  const activePriceRaw =
    activeVehicle && activeVariant
      ? getEffectivePriceRaw(activeVehicle, activeVariant, activeSpecs)
      : null;
  const activeOnRoadRaw =
    activeVehicle && activeVariant
      ? getEffectiveOnRoadRaw(activeVehicle, activeVariant, activeSpecs)
      : null;
  const hasOnRoad = parseNumericPrice(activeOnRoadRaw) !== null;
  const activeNumeric =
    parseNumericPrice(activeOnRoadRaw) ?? parseNumericPrice(activePriceRaw);

  const activeDownPayment =
    activeNumeric !== null ? (activeNumeric * downPaymentPct) / 100 : 0;
  const activePrincipal =
    activeNumeric !== null ? Math.max(0, activeNumeric - activeDownPayment) : 0;
  const activeMonthlyEmi =
    activeNumeric !== null
      ? calculateMonthlyEmi(activePrincipal, interestRate, tenureMonths)
      : null;

  const breakdownRows = useMemo(() => {
    if (!activeVehicle || !activeVariant) return [];
    const merged: Record<string, string | number | null | undefined> = {
      ...(activeVehicle.breakdown ?? {}),
      ...(activeVariant.breakdown ?? {}),
    };
    return Object.entries(merged)
      .filter(([, val]) => val !== null && val !== undefined && String(val).trim() !== '')
      .map(([key, val]) => ({
        key,
        label: formatBreakdownLabel(key),
        value: typeof val === 'number' ? formatInr(val) : String(val).trim(),
      }));
  }, [activeVehicle, activeVariant]);

  const variantOptions = useMemo<SelectOption[]>(() => {
    if (!activeVehicle) return [];
    return activeVariants.map((v) => {
      const m = mergeSpecs(activeVehicle, v);
      const p = formatPriceText(getEffectivePriceRaw(activeVehicle, v, m));
      return {
        value: v.id,
        label: v.label,
        meta: p !== 'On request' ? p : undefined,
      };
    });
  }, [activeVehicle, activeVariants]);

  const activeCityLabel =
    CITY_OPTIONS.find((c) => c.value === city)?.label ?? 'Coimbatore';

  const activeImage =
    activeVariant?.imageUrl || activeVehicle?.imageUrl || null;

  const activeHighlights = [
    { label: 'IDC range', value: cleanText(activeSpecs.idcRange) },
    { label: 'Battery', value: cleanText(activeSpecs.battery) },
    { label: 'Top speed', value: cleanText(activeSpecs.topSpeed) },
    { label: 'Rated load', value: cleanText(activeSpecs.ratedLoad) },
  ].filter((item) => item.value);

  const hasAnyOnRoadInApi = useMemo(
    () =>
      vehicles.some((v) =>
        getVariants(v).some(
          (vr) => parseNumericPrice(getEffectiveOnRoadRaw(v, vr, mergeSpecs(v, vr))) !== null
        )
      ),
    [vehicles]
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#101814]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 pb-24 sm:pt-16 sm:pb-28">
        {/* ===============================================================
            1. RESTRAINED EDITORIAL HEADER
           =============================================================== */}
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[40px] sm:text-[54px] font-medium tracking-[-0.035em] leading-[1.02] text-[#101814]">
              Pricing.
            </h1>
            <p className="mt-2.5 text-sm sm:text-[15px] text-[#647169]">
              {hasAnyOnRoadInApi
                ? `Estimated pricing for ${activeCityLabel}.`
                : 'Starting ex-showroom figures across Flio and Bheem.'}
            </p>
          </div>

          <div className="self-start sm:self-end">
            <InlineSelect
              ariaLabel="Select city"
              value={city}
              options={CITY_OPTIONS}
              onChange={setCity}
              variant="ghost"
              prefixIcon={<MapPin className="h-3.5 w-3.5" />}
              alignClass="left-0 sm:left-auto sm:right-0"
            />
          </div>
        </header>

        {/* ===============================================================
            2. LINEUP TABS & FULL / MONTHLY PRICE SWITCH
           =============================================================== */}
        <div className="mt-9 sm:mt-11 flex items-center justify-between gap-4 border-b border-[#E5EAE2]">
          <div role="tablist" aria-label="Filter lineup" className="flex items-center gap-6">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'everyday', label: 'Flio' },
                { id: 'utility', label: 'Bheem' },
              ] as const
            ).map((tab) => {
              const isActive = family === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFamily(tab.id)}
                  className={`-mb-px border-b-2 pb-3 text-[13px] sm:text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#1F4532] font-medium text-[#101814]'
                      : 'border-transparent text-[#6A7970] hover:text-[#101814]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="Price display mode"
            className="mb-2 inline-flex shrink-0 rounded-full bg-[#F1F5EF] p-0.5"
          >
            {(
              [
                { id: 'full', label: 'Full price' },
                { id: 'monthly', label: 'Monthly' },
              ] as const
            ).map((mode) => {
              const isCurrent = view === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  aria-pressed={isCurrent}
                  onClick={() => setView(mode.id)}
                  className={`rounded-full px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-white text-[#101814] shadow-[0_1px_3px_rgba(16,24,20,0.08)]'
                      : 'text-[#5E6D64] hover:text-[#101814]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ===============================================================
            3. COMPACT MONTHLY CONTROLS (ONLY VISIBLE IN MONTHLY MODE)
           =============================================================== */}
        {view === 'monthly' && (
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#E5EAE2] bg-[#F7FAF5] px-4 py-3.5 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#5D6C63]">Down payment</span>
              <div className="inline-flex items-center gap-1">
                {DOWN_PAYMENT_OPTIONS.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setDownPaymentPct(pct)}
                    className={`rounded-md px-2 py-1 font-medium tabular-nums transition-colors cursor-pointer ${
                      downPaymentPct === pct
                        ? 'bg-[#1F4532] text-white'
                        : 'text-[#2D3B33] hover:bg-[#E7EEE4]'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#5D6C63]">Tenure</span>
              <div className="inline-flex items-center gap-1">
                {TENURE_OPTIONS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTenureMonths(m)}
                    className={`rounded-md px-2 py-1 font-medium tabular-nums transition-colors cursor-pointer ${
                      tenureMonths === m
                        ? 'bg-[#1F4532] text-white'
                        : 'text-[#2D3B33] hover:bg-[#E7EEE4]'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#5D6C63]">Rate p.a.</span>
              <div className="inline-flex items-center rounded-md border border-[#D8E1D4] bg-white">
                <button
                  type="button"
                  aria-label="Decrease interest rate"
                  onClick={() =>
                    setInterestRate((r) => Math.max(7, Number((r - 0.5).toFixed(1))))
                  }
                  className="px-2 py-1 text-[#3D4E44] hover:bg-[#F2F6F0] cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[44px] text-center font-medium tabular-nums text-[#101814]">
                  {interestRate.toFixed(1)}%
                </span>
                <button
                  type="button"
                  aria-label="Increase interest rate"
                  onClick={() =>
                    setInterestRate((r) => Math.min(16, Number((r + 0.5).toFixed(1))))
                  }
                  className="px-2 py-1 text-[#3D4E44] hover:bg-[#F2F6F0] cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===============================================================
            4. AT-A-GLANCE FLAT HAIRLINE PRICE SHEET
           =============================================================== */}
        <div className="mt-8 sm:mt-10 space-y-10 sm:space-y-12">
          {loading && vehicles.length === 0 ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-5 w-5 animate-spin text-[#1F4532]/60" />
            </div>
          ) : (
            groups.map((group) => (
              <section key={group.id} aria-labelledby={`group-${group.id}`}>
                <div className="flex items-baseline justify-between border-b border-[#D5DDD2] pb-2.5">
                  <h2
                    id={`group-${group.id}`}
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4C6155]"
                  >
                    {group.label}
                  </h2>
                  <span className="text-[11px] text-[#7A8880]">
                    {view === 'monthly'
                      ? `${tenureMonths} mo · ${downPaymentPct}% down`
                      : hasAnyOnRoadInApi
                        ? activeCityLabel
                        : 'Starting MRP'}
                  </span>
                </div>

                <div>
                  {group.items.map((vehicle) => {
                    const variants = getVariants(vehicle);
                    const leadVariant = variants[0];
                    const leadSpecs = mergeSpecs(vehicle, leadVariant);
                    const priceInfo = getStartingPriceInfo(vehicle);
                    const isSelected = activeVehicle?.slug === vehicle.slug;

                    const rowDown =
                      priceInfo.numeric !== null
                        ? (priceInfo.numeric * downPaymentPct) / 100
                        : 0;
                    const rowMonthly =
                      priceInfo.numeric !== null
                        ? calculateMonthlyEmi(
                            priceInfo.numeric - rowDown,
                            interestRate,
                            tenureMonths
                          )
                        : null;

                    const specLine = [
                      cleanText(leadSpecs.battery),
                      cleanText(leadSpecs.idcRange)
                        ? `${cleanText(leadSpecs.idcRange)} IDC`
                        : '',
                      cleanText(leadSpecs.topSpeed),
                    ]
                      .filter(Boolean)
                      .join(' · ');

                    const rowImage = leadVariant.imageUrl || vehicle.imageUrl || null;

                    return (
                      <button
                        key={vehicle.slug}
                        type="button"
                        onClick={() => handleRowSelect(vehicle)}
                        className={`group flex w-full items-center justify-between gap-4 border-b border-[#E6EBE4] border-l-2 py-5 sm:py-6 px-3 sm:px-4 text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-l-[#1F4532] bg-[#F6F9F4]'
                            : 'border-l-transparent hover:bg-[#FAFBF9]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-5">
                          {/* Minimal image slot (hidden on narrow phones to keep price roomy) */}
                          <div className="hidden sm:flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-[#F2F5F0] overflow-hidden">
                            {rowImage ? (
                              <img
                                src={rowImage}
                                alt={vehicle.name}
                                className="max-h-full max-w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                              />
                            ) : (
                              <span className="text-[11px] font-medium tracking-[0.2em] text-[#78887E]">
                                {getMonogram(vehicle.name)}
                              </span>
                            )}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                              <span className="text-[17px] sm:text-[19px] font-medium tracking-[-0.015em] text-[#101814]">
                                {vehicle.name}
                              </span>
                              {variants.length > 1 && (
                                <span className="text-[11px] text-[#6F7E75]">
                                  {variants.length} variants
                                </span>
                              )}
                            </div>

                            {specLine && (
                              <p className="mt-1 truncate text-xs sm:text-[13px] text-[#64736A]">
                                {specLine}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          {view === 'monthly' && rowMonthly !== null ? (
                            <>
                              <p className="text-lg sm:text-[24px] font-medium tracking-[-0.025em] leading-none tabular-nums text-[#101814]">
                                {formatInr(rowMonthly)}
                                <span className="ml-0.5 text-xs sm:text-[13px] font-normal text-[#67766E]">
                                  /mo
                                </span>
                              </p>
                              <p className="mt-1.5 text-[11px] sm:text-xs tabular-nums text-[#69786F]">
                                {formatPriceText(priceInfo.primaryRaw)} total
                              </p>
                            </>
                          ) : (
                            <>
                              <p
                                className={
                                  priceInfo.numeric !== null
                                    ? 'text-lg sm:text-[24px] font-medium tracking-[-0.025em] leading-none tabular-nums text-[#101814]'
                                    : 'text-sm sm:text-base font-medium text-[#5C6B62]'
                                }
                              >
                                {priceInfo.hasMultiplePrices && priceInfo.numeric !== null
                                  ? `From ${formatPriceText(priceInfo.primaryRaw)}`
                                  : formatPriceText(priceInfo.primaryRaw)}
                              </p>
                              <p className="mt-1.5 text-[11px] sm:text-xs tabular-nums text-[#69786F]">
                                {rowMonthly !== null
                                  ? `Est. ${formatInr(rowMonthly)}/mo`
                                  : 'Via dealership'}
                              </p>
                            </>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>

        {/* ===============================================================
            5. SELECTED MODEL SNAPSHOT & BREAKDOWN
           =============================================================== */}
        {activeVehicle && activeVariant && (
          <section
            ref={detailRef}
            aria-label={`${activeVehicle.name} pricing details`}
            className="mt-12 sm:mt-16 rounded-2xl bg-[#F4F7F2] px-5 py-7 sm:px-9 sm:py-9"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Quiet visual slot */}
              <div className="md:col-span-5 flex h-44 sm:h-52 items-center justify-center rounded-xl bg-white/75 px-6">
                {activeImage ? (
                  <img
                    src={activeImage}
                    alt={`${activeVehicle.name} ${activeVariant.label}`}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <p className="text-xl font-medium tracking-[0.14em] uppercase text-[#4B5F53]">
                      {activeVehicle.name}
                    </p>
                    <p className="mt-1.5 text-xs text-[#79887F]">
                      {activeVehicle.tagline}
                    </p>
                  </div>
                )}
              </div>

              {/* Clean figures & next steps */}
              <div className="md:col-span-7 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE4D8] pb-5">
                  <div className="min-w-0">
                    <h2 className="text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-[#101814]">
                      {activeVehicle.name}
                    </h2>
                    {activeVariants.length > 1 ? (
                      <div className="mt-2.5">
                        <InlineSelect
                          ariaLabel={`Choose variant for ${activeVehicle.name}`}
                          value={activeVariant.id}
                          options={variantOptions}
                          onChange={setSelectedVariantId}
                          variant="field"
                          alignClass="left-0"
                        />
                      </div>
                    ) : (
                      <p className="mt-1 text-xs sm:text-[13px] text-[#5D6C63]">
                        {activeVariant.label}
                      </p>
                    )}
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-[11px] uppercase tracking-[0.1em] text-[#64736A]">
                      {hasOnRoad
                        ? `On-road · ${activeCityLabel}`
                        : 'Starting MRP'}
                    </p>
                    <p className="mt-0.5 text-2xl sm:text-[30px] font-medium tracking-[-0.025em] tabular-nums text-[#101814]">
                      {hasOnRoad
                        ? formatPriceText(activeOnRoadRaw)
                        : formatPriceText(activePriceRaw)}
                    </p>
                  </div>
                </div>

                {/* Live API fee breakdown if present; otherwise clean key specs */}
                {breakdownRows.length > 0 ? (
                  <dl className="mt-5 space-y-2 border-b border-[#DCE4D8] pb-5 text-[13px]">
                    <div className="flex justify-between gap-4 text-[#4A5A51]">
                      <dt>Ex-showroom / MRP</dt>
                      <dd className="font-medium tabular-nums text-[#101814]">
                        {formatPriceText(activePriceRaw)}
                      </dd>
                    </div>
                    {breakdownRows.map((row) => (
                      <div
                        key={row.key}
                        className="flex justify-between gap-4 text-[#4A5A51]"
                      >
                        <dt>{row.label}</dt>
                        <dd className="font-medium tabular-nums text-[#101814]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  activeHighlights.length > 0 && (
                    <dl className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-[#DCE4D8] pb-5">
                      {activeHighlights.map((item) => (
                        <div key={item.label}>
                          <dt className="text-[11px] text-[#66756C]">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 text-sm font-medium tabular-nums text-[#101814]">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )
                )}

                {activeMonthlyEmi !== null ? (
                  <p className="mt-4 text-xs sm:text-[13px] tabular-nums text-[#53635A]">
                    Estimated{' '}
                    <span className="font-medium text-[#101814]">
                      {formatInr(activeMonthlyEmi)}/mo
                    </span>{' '}
                    for {tenureMonths} months at {interestRate.toFixed(1)}% with{' '}
                    {formatInr(activeDownPayment)} down.
                  </p>
                ) : (
                  <p className="mt-4 text-xs sm:text-[13px] text-[#53635A]">
                    Contact an Ozotec dealer in {activeCityLabel} for current
                    pricing and finance options on {activeVehicle.name}.
                  </p>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Link
                    href={
                      activeNumeric !== null
                        ? `/vehicles/${activeVehicle.slug}`
                        : `/find-dealer?city=${encodeURIComponent(city)}&model=${encodeURIComponent(activeVehicle.slug)}`
                    }
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1F4532] px-5 text-xs sm:text-[13px] font-medium text-white transition-colors hover:bg-[#173628]"
                  >
                    <span>
                      {activeNumeric !== null
                        ? `Explore ${activeVehicle.name}`
                        : `Find dealer in ${activeCityLabel}`}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href={`/compare?models=${encodeURIComponent(
                      `${activeVehicle.slug}:${activeVariant.id}`
                    )}`}
                    className="inline-flex h-10 items-center rounded-full border border-[#C9D3C5] bg-white px-5 text-xs sm:text-[13px] font-medium text-[#1D2B23] transition-colors hover:border-[#1F4532] hover:text-[#1F4532]"
                  >
                    Compare
                  </Link>

                  {activeNumeric !== null && (
                    <Link
                      href={`/find-dealer?city=${encodeURIComponent(city)}&model=${encodeURIComponent(activeVehicle.slug)}`}
                      className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-medium text-[#1F4532] underline underline-offset-4 decoration-[#1F4532]/35 hover:decoration-[#1F4532]"
                    >
                      <span>Dealers in {activeCityLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===============================================================
            6. QUIET FOOTER NAVIGATION
           =============================================================== */}
        <footer className="mt-14 flex flex-col gap-4 border-t border-[#E5EAE2] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#5D6C63]">
            Looking to weigh range, speed, and load side by side?
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#1F4532]">
            <Link
              href="/compare"
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              <span>Compare models</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/find-dealer?city=${encodeURIComponent(city)}`}
              className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
            >
              <span>Find a dealer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
