'use client';
import TestRideModal from '@/components/test-ride/TestRideModal';
import { useState, useRef, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Check,
  SlidersHorizontal,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  BatteryCharging,
  ShieldCheck,
  PackageCheck,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import type { VehicleCardItem } from '@/app/vehicles/VehiclesClient';
import type { VehicleDetail, VehicleVariant } from '@/lib/vehicles';

// Optional extra fields your backend API can add later without breaking types
type ExtendedVehicleDetail = VehicleDetail & {
  heroImage?: string | null;
  designEyebrow?: string;
  designTitle?: string;
  designDescription?: string;
  designImage?: string | null;
};

interface NormalizedSpec {
  value: string;
  note?: string;
}

const PREFERRED_SPEC_ORDER = [
  'IDC range',
  'Battery',
  'Top speed',
  'Standard charging',
  'Rated load',
  'Ride modes',
  'Made for',
  'Starting MRP',
];

const TOP_SPEC_KEYS = ['IDC range', 'Battery', 'Top speed', 'Standard charging'];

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

const INFO_STRIP_ITEMS = [
  {
    icon: BatteryCharging,
    title: 'Understand your charging',
    description: 'Talk through battery and charger options before deciding.',
    linkLabel: 'Explore charging',
    href: '/ownership#charging',
  },
  {
    icon: ShieldCheck,
    title: 'Get your warranty in writing',
    description: 'Check the cover, service conditions and terms for your variant.',
    linkLabel: 'Understand your cover',
    href: '/ownership#warranty',
  },
  {
    icon: PackageCheck,
    title: 'Ready for the next step?',
    description: 'Ask about availability and starting your reservation enquiry.',
    linkLabel: 'Enquire about reserving',
    href: '#reserve',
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

function formatSpecLabel(key: string): string {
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

function formatPrimitive(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) {
    return value
      .filter((item) => typeof item === 'string' || typeof item === 'number')
      .map((item) => String(item).trim())
      .filter(Boolean)
      .join(', ');
  }
  if (typeof value === 'object') return '';
  return String(value).trim();
}

function normalizeSpecEntry(raw: unknown): NormalizedSpec | null {
  if (raw === null || raw === undefined) return null;

  if (typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    if ('value' in obj) {
      const value = formatPrimitive(obj.value);
      const note =
        typeof obj.note === 'string' && obj.note.trim()
          ? obj.note.trim()
          : undefined;
      return value ? { value, note } : null;
    }
    return null;
  }

  const value = formatPrimitive(raw);
  return value ? { value } : null;
}

function isLightHex(hex?: string): boolean {
  if (!hex) return false;
  const clean = hex.replace('#', '').trim();
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) return false;

  const r = parseInt(expanded.slice(0, 2), 16);
  const g = parseInt(expanded.slice(2, 4), 16);
  const b = parseInt(expanded.slice(4, 6), 16);
  return 0.299 * r + 0.587 * g + 0.114 * b > 175;
}

function getMonogram(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

function VariantDropdown({
  variants,
  selectedIdx,
  onSelect,
  align = 'left',
}: {
  variants: VehicleVariant[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
  align?: 'left' | 'right';
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const active = variants[selectedIdx] ?? variants[0];

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  if (!active) return null;

  return (
    <div ref={containerRef} className="relative w-full sm:w-[300px]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left transition-all cursor-pointer ${
          open
            ? 'border-[#1F4532] ring-2 ring-[#1F4532]/10'
            : 'border-[#CFD9CA] hover:border-[#1F4532]/60'
        }`}
      >
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-[#101814] truncate">
            {active.name}
          </p>
          <p className="text-xs text-[#64736A] truncate tabular-nums">
            {[active.range, active.price].filter(Boolean).join(' • ')}
          </p>
        </div>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-[#5D6C63] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#1F4532]' : ''
          }`}
        />
      </button>

      <div
        role="listbox"
        aria-label="Select variant"
        className={`absolute z-30 mt-2 w-full rounded-2xl border border-[#DCE4D8] bg-white/95 shadow-[0_18px_40px_-14px_rgba(16,24,20,0.2)] backdrop-blur-md overflow-hidden transition-all duration-200 origin-top ${
          align === 'right' ? 'right-0' : 'left-0'
        } ${
          open
            ? 'opacity-100 scale-y-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 scale-y-95 -translate-y-1 pointer-events-none'
        }`}
      >
        <ul className="max-h-72 overflow-y-auto p-1.5 space-y-0.5">
          {variants.map((variant, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <li key={variant.id || variant.name}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelect(idx);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#EFF3EC] text-[#1F4532]'
                      : 'text-[#1E2B24] hover:bg-[#EFF3EC]/60'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-sm truncate ${
                        isSelected ? 'font-semibold' : 'font-medium'
                      }`}
                    >
                      {variant.name}
                    </p>
                    <p className="text-xs text-[#66756C] truncate">
                      {[variant.range, variant.battery]
                        .filter(Boolean)
                        .join(' • ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {variant.price && (
                      <span className="text-xs font-semibold tabular-nums text-[#101814]">
                        {variant.price}
                      </span>
                    )}
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#1F4532] shrink-0" />
                    )}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function VehicleDetailClient({
  vehicle,
  otherVehicles,
}: {
  vehicle: ExtendedVehicleDetail;
  otherVehicles: VehicleCardItem[];
}) {
  // 1. Dynamic Hero Image Slider state
  const galleryImages = useMemo(() => {
    if (vehicle.gallery && vehicle.gallery.length > 0) return vehicle.gallery;
    return vehicle.image ? [vehicle.image] : [];
  }, [vehicle.gallery, vehicle.image]);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
const [testRideOpen, setTestRideOpen] = useState(false);
const [modalMode, setModalMode] = useState<'test-ride' | 'reserve'>('test-ride');

  // Fuel savings estimator inputs (all user-editable)
  const [dailyKm, setDailyKm] = useState(30);
  const [petrolMileage, setPetrolMileage] = useState(45);
  const [petrolPrice, setPetrolPrice] = useState(102);
  const [evCostPerKm, setEvCostPerKm] = useState(0.25);

  // Reset selections cleanly if navigating between two vehicle slugs
  useEffect(() => {
    setActiveSlideIdx(0);
    setSelectedVariantIdx(0);
    setSelectedColorIdx(0);
  }, [vehicle.slug]);

  const safeSlideIdx =
    galleryImages.length > 0
      ? Math.min(activeSlideIdx, galleryImages.length - 1)
      : 0;

  const variants = vehicle.variants ?? [];
  const safeVariantIdx =
    variants.length > 0 ? Math.min(selectedVariantIdx, variants.length - 1) : 0;
  const activeVariant = variants[safeVariantIdx] ?? null;

  const colorCount = vehicle.colors.length;
  const safeColorIdx =
    colorCount > 0 ? Math.min(selectedColorIdx, colorCount - 1) : 0;

  // Merge base + variant specs dynamically (supports { value, note } or flat primitives)
  const specRows = useMemo(() => {
    const rawMerged: Record<string, unknown> = {
      ...(vehicle.specs ?? {}),
      ...(activeVariant?.specs ?? {}),
    };

    const normalized = new Map<string, { label: string; entry: NormalizedSpec }>();
    for (const [key, rawVal] of Object.entries(rawMerged)) {
      const entry = normalizeSpecEntry(rawVal);
      if (entry) {
        normalized.set(key, { label: formatSpecLabel(key), entry });
      }
    }

    const orderedKeys = Array.from(normalized.keys()).sort((a, b) => {
      const idxA = PREFERRED_SPEC_ORDER.findIndex(
        (k) =>
          k.toLowerCase() === a.toLowerCase() ||
          k.toLowerCase() === formatSpecLabel(a).toLowerCase()
      );
      const idxB = PREFERRED_SPEC_ORDER.findIndex(
        (k) =>
          k.toLowerCase() === b.toLowerCase() ||
          k.toLowerCase() === formatSpecLabel(b).toLowerCase()
      );
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return 0;
    });

    return orderedKeys.map((key) => {
      const item = normalized.get(key)!;
      return { key, label: item.label, ...item.entry };
    });
  }, [vehicle.specs, activeVariant]);

  const topSpecs = useMemo(
    () =>
      TOP_SPEC_KEYS.map((target) =>
        specRows.find(
          (row) =>
            row.key.toLowerCase() === target.toLowerCase() ||
            row.label.toLowerCase() === target.toLowerCase()
        )
      ).filter((item): item is (typeof specRows)[number] => Boolean(item)),
    [specRows]
  );

  // Full-bleed panoramic photo mode if backend supplies `heroImage`
  const hasPanoramicHero = Boolean(vehicle.heroImage);
  const heroDisplayImage = vehicle.heroImage ?? galleryImages[safeSlideIdx] ?? null;

  // Signature design band image & text
  const designImage =
    vehicle.designImage ??
    (galleryImages.length > 1 ? galleryImages[1] : galleryImages[0] ?? null);
  const leadHighlight = vehicle.highlights[0] ?? null;
  const designTitle =
    vehicle.designTitle ??
    leadHighlight?.title ??
    `Built around ${vehicle.name}`;
  const designDescription =
    vehicle.designDescription ??
    leadHighlight?.description ??
    vehicle.description;

  // Fuel savings math
  const annualKm = dailyKm * 365;
  const yearlyPetrolCost = (annualKm / Math.max(1, petrolMileage)) * petrolPrice;
  const yearlyEvCost = annualKm * evCostPerKm;
  const yearlyDifference = yearlyPetrolCost - yearlyEvCost;

  const nextSlide = () =>
    setActiveSlideIdx((prev) => (prev + 1) % galleryImages.length);
  const prevSlide = () =>
    setActiveSlideIdx(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length
    );

  const nextShade = () =>
    setSelectedColorIdx((prev) => (prev + 1) % colorCount);
  const prevShade = () =>
    setSelectedColorIdx((prev) => (prev - 1 + colorCount) % colorCount);

  const compareHref = `/compare?models=${encodeURIComponent(
    activeVariant?.id ? `${vehicle.slug}:${activeVariant.id}` : vehicle.slug
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#101814] overflow-x-clip">
      <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-20 sm:pt-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm text-[#64736A] mb-5"
        >
          <Link href="/" className="hover:text-[#1F4532] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/vehicles"
            className="hover:text-[#1F4532] transition-colors"
          >
            Our vehicles
          </Link>
          <span>/</span>
          <span className="text-[#101814] font-medium">{vehicle.name}</span>
        </nav>

        {/* ===============================================================
            1. PANORAMIC EDITORIAL HERO
           =============================================================== */}
        <section
          className={`relative w-full overflow-hidden rounded-3xl ${
            hasPanoramicHero
              ? 'min-h-[380px] sm:min-h-[480px] lg:min-h-[560px] bg-[#16261E]'
              : 'min-h-[360px] sm:min-h-[440px] lg:min-h-[500px] bg-[#EFF3EC]'
          }`}
        >
          {hasPanoramicHero && heroDisplayImage ? (
            <>
              <img
                src={heroDisplayImage}
                alt={vehicle.name}
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0D1A13]/80 via-[#0D1A13]/25 to-transparent"
              />
            </>
          ) : (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[72px] sm:text-[130px] lg:text-[180px] font-medium uppercase tracking-[0.08em] text-[#1F4532]/[0.06] leading-none whitespace-nowrap"
              >
                {vehicle.watermark}
              </span>
              {galleryImages.length > 0 && (
                <div className="relative z-[1] flex h-[320px] sm:h-[400px] lg:h-[470px] w-full items-center justify-center px-10 py-8 sm:px-20 lg:px-28">
                  <img
                    key={galleryImages[safeSlideIdx]}
                    src={galleryImages[safeSlideIdx]}
                    alt={`${vehicle.name} view ${safeSlideIdx + 1}`}
                    className="max-h-full max-w-full object-contain drop-shadow-[0_24px_30px_rgba(16,24,20,0.16)] transition-all duration-300"
                  />
                </div>
              )}
            </>
          )}

          {/* Top-left series pill */}
          <span
            className={`absolute top-5 left-5 sm:top-7 sm:left-7 z-10 rounded-full px-3.5 py-1 text-xs font-medium tracking-[0.06em] ${
              hasPanoramicHero
                ? 'border border-white/25 bg-black/25 text-white backdrop-blur-sm'
                : 'border border-[#CFD9CA] bg-white/95 text-[#35483D]'
            }`}
          >
            {vehicle.badge}
          </span>

          {/* Bottom-left editorial title overlay */}
          <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pointer-events-none">
            <div>
              <p
                className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                  hasPanoramicHero ? 'text-[#DCE8DA]' : 'text-[#4C6155]'
                }`}
              >
                {vehicle.category === 'utility'
                  ? 'Built for the work ahead'
                  : 'Designed around every journey'}
              </p>
              <h1
                className={`mt-1.5 text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-[-0.03em] leading-[1.02] ${
                  hasPanoramicHero ? 'text-white' : 'text-[#101814]'
                }`}
              >
                {vehicle.name}
              </h1>
            </div>

            {!hasPanoramicHero && galleryImages.length > 1 && (
              <div className="pointer-events-auto flex items-center gap-2">
                {galleryImages.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`View image ${idx + 1}`}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === safeSlideIdx
                        ? 'w-7 bg-[#1F4532]'
                        : 'w-2 bg-[#1F4532]/25 hover:bg-[#1F4532]/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Left/Right gallery arrows when multiple studio images exist */}
          {!hasPanoramicHero && galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-[#DCE4D8] bg-white/90 text-[#1F4532] flex items-center justify-center hover:border-[#1F4532] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full border border-[#DCE4D8] bg-white/90 text-[#1F4532] flex items-center justify-center hover:border-[#1F4532] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </section>

        {/* ===============================================================
            2. OVERVIEW + VARIANT SELECTOR + PRIMARY ACTIONS
           =============================================================== */}
        <section className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 border-b border-[#E1E7DC] pb-12">
          <div className="lg:col-span-7">
            <p className="text-xl sm:text-2xl font-medium tracking-[-0.015em] text-[#1F4532]">
              {vehicle.tagline}
            </p>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#55645B] max-w-2xl">
              {vehicle.description}
            </p>

            {vehicle.highlights.length > 0 && (
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {vehicle.highlights.slice(0, 3).map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-2 text-sm text-[#2A3830]"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#1F4532] mt-0.5" />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#E1E7DC] lg:pl-10">
            {variants.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between gap-2 mb-2 max-w-[300px]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6E63]">
                    Select variant
                  </p>
                  {activeVariant?.price && (
                    <span className="text-xs text-[#64736A]">Est. MRP</span>
                  )}
                </div>

                <VariantDropdown
                  variants={variants}
                  selectedIdx={safeVariantIdx}
                  onSelect={setSelectedVariantIdx}
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
  type="button"
  onClick={() => {
  setModalMode('test-ride');
  setTestRideOpen(true);
}}
  className="flex-1 sm:flex-none sm:min-w-[200px] inline-flex h-12 cursor-pointer items-center justify-center rounded-full bg-[#1F4532] px-6 text-[15px] font-medium text-white transition-colors hover:bg-[#173628]"
>
  Book a test ride
</button>
              <Link
                href="/pricing"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#CFD9CA] bg-white px-5 text-[15px] font-medium text-[#101814] hover:border-[#1F4532] hover:text-[#1F4532] transition-colors whitespace-nowrap"
              >
                View pricing
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6 text-sm font-medium text-[#4C5C53]">
              <Link
                href={compareHref}
                className="inline-flex items-center gap-1.5 hover:text-[#1F4532] transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Add to compare
              </Link>
              {vehicle.brochureUrl && (
                <a
                  href={vehicle.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#1F4532] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Brochure PDF
                </a>
              )}
            </div>
          </div>
        </section>

        {/* ===============================================================
            3. SHADES 3-CARD DEPTH CAROUSEL
           =============================================================== */}
        {colorCount > 0 && (
          <section className="relative mt-20 py-16 sm:py-24 rounded-3xl bg-[#EFF3EC] overflow-hidden px-4 sm:px-10">
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-medium tracking-[-0.025em] text-[#101814]">
                Choose your shade
              </h2>
              <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#4C6155]">
                Ozotec {vehicle.name}
              </p>
            </div>

            {/* Smooth Sliding 3-Card Showcase */}
            <div className="relative z-10 mt-12 h-[360px] sm:h-[440px] lg:h-[480px] w-full flex items-center justify-center overflow-hidden">
              {vehicle.colors.map((color, idx) => {
                const cardImg = color.image ?? vehicle.image;
                const cardBg = color.bgHex ?? color.hex;
                const lightSurface = isLightHex(cardBg);

                let offset = idx - safeColorIdx;
                if (colorCount > 2) {
                  if (offset > colorCount / 2) offset -= colorCount;
                  if (offset < -colorCount / 2) offset += colorCount;
                }

                const isCenter = offset === 0;
                const isLeft = offset === -1;
                const isRight = offset === 1;
                const isVisible = isCenter || isLeft || isRight;

                const transform = isCenter
                  ? 'translateX(0%) scale(1)'
                  : isLeft
                    ? 'translateX(-82%) scale(0.84)'
                    : isRight
                      ? 'translateX(82%) scale(0.84)'
                      : offset < 0
                        ? 'translateX(-140%) scale(0.7)'
                        : 'translateX(140%) scale(0.7)';

                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Select ${color.name}`}
                    aria-hidden={!isVisible}
                    tabIndex={isVisible ? 0 : -1}
                    style={{ backgroundColor: cardBg, transform }}
                    className={`absolute rounded-3xl overflow-hidden flex flex-col justify-between text-left w-[275px] sm:w-[375px] lg:w-[430px] h-[330px] sm:h-[420px] lg:h-[460px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer ${
                      isCenter
                        ? 'opacity-100 shadow-2xl z-20'
                        : isVisible
                          ? 'hidden md:flex opacity-80 hover:opacity-95 shadow-md z-10'
                          : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    <div className="p-6 sm:p-8 z-10">
                      <p
                        className={`text-2xl sm:text-3xl font-medium uppercase tracking-wide leading-tight ${
                          lightSurface ? 'text-[#101814]' : 'text-white'
                        }`}
                      >
                        {vehicle.name}
                      </p>
                      <p
                        className={`mt-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-opacity duration-300 ${
                          isCenter ? 'opacity-100' : 'opacity-0'
                        } ${
                          lightSurface ? 'text-[#2D3C33]' : 'text-white/90'
                        }`}
                      >
                        {color.name}
                      </p>
                    </div>

                    {cardImg && (
                      <img
                        src={cardImg}
                        alt={`${vehicle.name} in ${color.name}`}
                        className="absolute bottom-4 right-0 left-0 mx-auto h-[72%] w-auto max-w-[92%] object-contain drop-shadow-xl"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls: < Swatches > */}
            <div className="relative z-10 mt-10 flex items-center justify-center gap-5 sm:gap-8">
              {colorCount > 1 && (
                <button
                  type="button"
                  onClick={prevShade}
                  aria-label="Previous shade"
                  className="h-11 w-11 shrink-0 rounded-full border border-[#CFD9CB] bg-white flex items-center justify-center text-[#1F4532] hover:border-[#1F4532] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="flex items-start justify-center gap-4 sm:gap-6 overflow-x-auto py-1 px-2">
                {vehicle.colors.map((color, idx) => {
                  const isActive = idx === safeColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className="flex flex-col items-center gap-2 shrink-0 cursor-pointer group"
                    >
                      <span
                        className={`h-9 w-9 sm:h-10 sm:w-10 rounded-full border-2 transition-all flex items-center justify-center ${
                          isActive
                            ? 'border-[#1F4532] ring-2 ring-[#1F4532]/20 scale-110'
                            : 'border-[#CFD9CB] group-hover:border-[#6A7B71]'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {isActive && (
                          <span
                            className={`h-2.5 w-2.5 rounded-full shadow-sm ${
                              isLightHex(color.hex) ? 'bg-[#101814]' : 'bg-white'
                            }`}
                          />
                        )}
                      </span>
                      <span
                        className={`text-xs max-w-[80px] text-center leading-tight ${
                          isActive
                            ? 'font-semibold text-[#101814]'
                            : 'text-[#55645B]'
                        }`}
                      >
                        {color.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {colorCount > 1 && (
                <button
                  type="button"
                  onClick={nextShade}
                  aria-label="Next shade"
                  className="h-11 w-11 shrink-0 rounded-full border border-[#CFD9CB] bg-white flex items-center justify-center text-[#1F4532] hover:border-[#1F4532] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          </section>
        )}

        {/* ===============================================================
            4. SIGNATURE DESIGN EDITORIAL BAND
           =============================================================== */}
        {(designImage || vehicle.highlights.length > 0) && (
          <section className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                {vehicle.designEyebrow ?? 'Signature design'}
              </p>
              <h2 className="mt-2.5 text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#101814] leading-[1.1]">
                {designTitle}
              </h2>
              <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#55645B]">
                {designDescription}
              </p>

              {vehicle.highlights.length > 1 && (
                <div className="mt-6 divide-y divide-[#E1E7DC] border-t border-b border-[#E1E7DC]">
                  {vehicle.highlights.slice(0, 3).map((item) => (
                    <div key={item.title} className="py-3.5">
                      <p className="text-[15px] font-medium text-[#101814]">
                        {item.title}
                      </p>
                      {item.description && (
                        <p className="mt-0.5 text-sm text-[#55645B]">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-3xl bg-[#EFF3EC] overflow-hidden flex items-center justify-center p-8 sm:p-12">
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-4 right-6 text-6xl sm:text-8xl font-medium uppercase tracking-[0.12em] text-[#1F4532]/[0.06] leading-none"
              >
                {vehicle.watermark}
              </span>
              {designImage ? (
                <img
                  src={designImage}
                  alt={`${vehicle.name} design detail`}
                  className="relative z-[1] max-h-full max-w-full object-contain drop-shadow-[0_18px_24px_rgba(16,24,20,0.14)]"
                />
              ) : (
                <span className="text-xs uppercase tracking-widest text-[#79887F]">
                  {vehicle.name}
                </span>
              )}
            </div>
          </section>
        )}

        {/* ===============================================================
            5. WHAT COULD YOU SAVE? (Flat Interactive Fuel Estimator)
           =============================================================== */}
        <section className="mt-20 rounded-3xl border border-[#DCE4D8] bg-[#EFF3EC] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                Running cost estimator
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#101814]">
                What could you save?
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#55645B]">
                Adjust your daily ride and local fuel rate to compare yearly
                petrol spend against charging {vehicle.name}.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-medium text-[#2A3830]">
                    <label htmlFor="daily-km">Daily distance</label>
                    <span className="tabular-nums font-semibold text-[#101814]">
                      {dailyKm} km
                    </span>
                  </div>
                  <input
                    id="daily-km"
                    type="range"
                    min={5}
                    max={150}
                    step={5}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#D5DDD2] accent-[#1F4532]"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-medium text-[#2A3830]">
                    <label htmlFor="petrol-mileage">Mileage (km/litre)</label>
                    <span className="tabular-nums font-semibold text-[#101814]">
                      {petrolMileage} km/L
                    </span>
                  </div>
                  <input
                    id="petrol-mileage"
                    type="range"
                    min={15}
                    max={90}
                    step={1}
                    value={petrolMileage}
                    onChange={(e) => setPetrolMileage(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#D5DDD2] accent-[#1F4532]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <label className="block">
                    <span className="text-xs text-[#55645B]">
                      Petrol (₹/L)
                    </span>
                    <input
                      type="number"
                      min={1}
                      step={1}
                      value={petrolPrice}
                      onChange={(e) =>
                        setPetrolPrice(Math.max(1, Number(e.target.value) || 0))
                      }
                      className="mt-1 w-full rounded-xl border border-[#CFD9CA] bg-white px-3 py-2 text-sm font-semibold tabular-nums text-[#101814] focus:border-[#1F4532] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs text-[#55645B]">
                      EV cost (₹/km)
                    </span>
                    <input
                      type="number"
                      min={0}
                      step={0.05}
                      value={evCostPerKm}
                      onChange={(e) =>
                        setEvCostPerKm(Math.max(0, Number(e.target.value) || 0))
                      }
                      className="mt-1 w-full rounded-xl border border-[#CFD9CA] bg-white px-3 py-2 text-sm font-semibold tabular-nums text-[#101814] focus:border-[#1F4532] focus:outline-none"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl bg-white border border-[#DCE4D8] p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                    {yearlyDifference >= 0
                      ? 'Estimated yearly savings'
                      : 'Estimated yearly difference'}
                  </p>
                  <p className="mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] tabular-nums text-[#1F4532]">
                    {formatInr(Math.abs(yearlyDifference))}
                  </p>
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-[#E1E7DC] pt-4 text-sm">
                  <div className="flex justify-between gap-2 text-[#55645B]">
                    <dt>Petrol / year</dt>
                    <dd className="font-semibold tabular-nums text-[#101814]">
                      {formatInr(yearlyPetrolCost)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2 text-[#55645B]">
                    <dt>Electric / year</dt>
                    <dd className="font-semibold tabular-nums text-[#1F4532]">
                      {formatInr(yearlyEvCost)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* ===============================================================
            6. FLAT HORIZONTAL-LINE SPECIFICATION TABLE
           =============================================================== */}
        {specRows.length > 0 && (
          <section className="mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                  Technical specifications
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#101814]">
                  {activeVariant
                    ? `${vehicle.name} · ${activeVariant.name}`
                    : `${vehicle.name} specifications`}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {variants.length > 1 && (
                  <VariantDropdown
                    variants={variants}
                    selectedIdx={safeVariantIdx}
                    onSelect={setSelectedVariantIdx}
                    align="right"
                  />
                )}
                <Link
                  href={compareHref}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#CFD9CA] bg-white px-5 text-sm font-medium text-[#101814] hover:border-[#1F4532] hover:text-[#1F4532] transition-colors whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Compare side by side
                </Link>
              </div>
            </div>

            {topSpecs.length > 0 && (
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 rounded-2xl border border-[#DCE4D8] overflow-hidden divide-x divide-y lg:divide-y-0 divide-[#DCE4D8] bg-[#EFF3EC]/45">
                {topSpecs.map((spec) => (
                  <div key={spec.key} className="p-5 sm:p-6">
                    <p className="text-xs sm:text-sm text-[#55645B]">
                      {spec.label}
                    </p>
                    <p className="mt-2.5 text-xl sm:text-2xl font-semibold tabular-nums text-[#101814]">
                      {spec.value}
                    </p>
                    {spec.note && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64736A]">
                        {spec.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <table className="mt-8 w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-[#CFD9CA]">
                  <th
                    scope="col"
                    className="w-[38%] sm:w-[240px] lg:w-[300px] py-3.5 pr-3 sm:pr-6 align-top text-sm font-semibold text-[#101814]"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 pr-2 sm:pr-6 align-top text-sm font-semibold text-[#101814] break-words"
                  >
                    <span>{vehicle.name}</span>
                    {activeVariant && (
                      <span className="mt-0.5 block text-xs font-normal leading-snug text-[#64736A] break-words">
                        {activeVariant.name}
                      </span>
                    )}
                  </th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((row) => (
                  <tr
                    key={row.key}
                    className="border-b border-[#E1E7DC] transition-colors hover:bg-[#EFF3EC]/60"
                  >
                    <th
                      scope="row"
                      className="py-3.5 pr-3 sm:pr-6 align-top text-sm font-normal text-[#1F2924] break-words"
                    >
                      {row.label}
                    </th>
                    <td className="py-3.5 pr-2 sm:pr-6 align-top text-sm font-normal tabular-nums text-[#2A352F] break-words">
                      <span className="font-medium text-[#101814]">
                        {row.value}
                      </span>
                      {row.note && (
                        <span className="mt-1 block text-xs leading-relaxed text-[#64736A]">
                          {row.note}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* ===============================================================
            7. 3-COLUMN OWNERSHIP INFO STRIP
           =============================================================== */}
      <section className="mt-16 rounded-2xl bg-[#EFF3EC] p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {INFO_STRIP_ITEMS.map(
            ({ icon: Icon, title, description, linkLabel, href }) => (
              <div key={title} className="flex flex-col">
                <Icon className="w-5 h-5 text-[#1F4532]" />
                <h3 className="mt-4 text-base font-semibold text-[#101814]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#55645B]">
                  {description}
                </p>
                {href === '#reserve' ? (
                  <button
                    type="button"
                    onClick={() => {
                      setModalMode('reserve');
                      setTestRideOpen(true);
                    }}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1 text-sm font-medium text-[#1F4532] underline underline-offset-4 hover:text-[#173628] self-start"
                  >
                    <span>{linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={href}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1F4532] underline underline-offset-4 hover:text-[#173628] self-start"
                  >
                    <span>{linkLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )
          )}
        </section>
        {/* ===============================================================
            8. KEEP EXPLORING
           =============================================================== */}
        {otherVehicles.length > 0 && (
          <section className="mt-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                  Keep exploring
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#101814]">
                  There's more than one way to go electric.
                </h2>
              </div>

              <Link
                href="/compare"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#CFD9CA] bg-white px-5 text-sm font-medium text-[#101814] hover:border-[#1F4532] hover:text-[#1F4532] transition-colors whitespace-nowrap self-start sm:self-auto"
              >
                <span>Compare models</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherVehicles.map((other) => (
                <Link
                  key={other.slug}
                  href={`/vehicles/${other.slug}`}
                  className="group rounded-2xl border border-[#DCE4D8] bg-white overflow-hidden transition-colors hover:border-[#1F4532]/50"
                >
                  <div className="relative h-56 bg-[#EFF3EC] flex items-center justify-center overflow-hidden p-5">
                    <span className="absolute top-4 left-4 z-10 rounded-full border border-[#CFD9CA] bg-white/95 px-3 py-1 text-xs font-medium text-[#35483D]">
                      {other.badge}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2 left-1/2 -translate-x-1/2 text-5xl font-medium tracking-[0.12em] text-[#1F4532]/[0.06] select-none pointer-events-none whitespace-nowrap"
                    >
                      {other.watermark}
                    </span>
                    {other.image ? (
                      <img
                        src={other.image}
                        alt={other.name}
                        className="relative z-[1] h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="relative z-[1] text-lg font-medium tracking-[0.2em] text-[#7A8880]">
                        {getMonogram(other.name)}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-[#101814]">
                      {other.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#55645B]">
                      {other.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
     <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        defaultModel={vehicle.name}
        mode={modalMode}
      />
    </div>
  );
}