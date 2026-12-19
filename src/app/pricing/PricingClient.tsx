'use client';
import QuoteModal from './QuoteModal';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  Check,
  ChevronDown,
  FileText,
  Headphones,
  HelpCircle,
  Info,
  MapPin,
  ReceiptText,
} from 'lucide-react';

// Optional: set in .env.local when Ozotec's backend API is ready.
const PRICING_API_URL =
  process.env.NEXT_PUBLIC_PRICING_API_URL ??
  process.env.NEXT_PUBLIC_VEHICLES_API_URL ??
  '';

export type VehicleCategory = 'everyday' | 'utility';

export interface PricingVariant {
  id: string;
  label: string;
  batteryType?: string;
  voltage?: string;
  price: number;
  imageUrl?: string | null;
}

export interface PricingModel {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  category: VehicleCategory;
  defaultBatteryLabel: string;
  imageUrl?: string | null;
  imageNote: string;
  variants: PricingVariant[];
}

const DEFAULT_MODELS: PricingModel[] = [
  {
    id: 'flio-pro-v2',
    slug: 'flio-pro',
    name: 'Flio Pro V2',
    shortName: 'Flio Pro V2',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 48V',
    imageUrl: null, // e.g. '/images/flio-pro-v2.png'
    imageNote:
      'Representative Flio Pro image. Confirm the final configuration and colour with your dealer.',
    variants: [
      {
        id: 'graphene-48v',
        label: 'Graphene 48V · 48V',
        batteryType: 'Graphene',
        voltage: '48 V',
        price: 51500,
      },
      {
        id: 'graphene-60v',
        label: 'Graphene 60V · 60V',
        batteryType: 'Graphene',
        voltage: '60 V',
        price: 56500,
      },
      {
        id: 'lfp-48v',
        label: 'LFP Smart · 48V',
        batteryType: 'LFP Smart',
        voltage: '48 V',
        price: 68500,
      },
    ],
  },
  {
    id: 'flio-neo',
    slug: 'flio-neo',
    name: 'Flio Neo',
    shortName: 'Flio Neo',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 60V',
    imageUrl: null,
    imageNote:
      'Representative Flio Neo image. Confirm the final configuration and colour with your dealer.',
    variants: [
      {
        id: 'graphene-60v',
        label: 'Graphene 60V · 60V',
        batteryType: 'Graphene',
        voltage: '60 V',
        price: 75000,
      },
      {
        id: 'lfp-60v',
        label: 'LFP Smart · 60V',
        batteryType: 'LFP Smart',
        voltage: '60 V',
        price: 88000,
      },
    ],
  },
  {
    id: 'flio-max',
    slug: 'flio-max',
    name: 'Flio Max',
    shortName: 'Flio Max',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 60V',
    imageUrl: null,
    imageNote:
      'Representative Flio Max image. Confirm the final configuration and colour with your dealer.',
    variants: [
      {
        id: 'graphene-60v',
        label: 'Graphene 60V · 60V',
        batteryType: 'Graphene',
        voltage: '60 V',
        price: 75000,
      },
      {
        id: 'lfp-60v',
        label: 'LFP Extended · 60V',
        batteryType: 'LFP',
        voltage: '60 V',
        price: 92000,
      },
    ],
  },
  {
    id: 'bheem-lite',
    slug: 'bheem-lite',
    name: 'Bheem Lite',
    shortName: 'Bheem Lite',
    badge: 'Utility scooter',
    category: 'utility',
    defaultBatteryLabel: 'Smart Fixed',
    imageUrl: null,
    imageNote:
      'Representative Bheem Lite image. Confirm the final configuration and colour with your dealer.',
    variants: [
      {
        id: 'smart-fixed',
        label: 'Smart Fixed · 60V',
        batteryType: 'Smart Fixed',
        voltage: '60 V',
        price: 105490,
      },
      {
        id: 'smart-fixed-plus',
        label: 'Smart Fixed Plus · 60V',
        batteryType: 'Smart Fixed',
        voltage: '60 V',
        price: 118990,
      },
    ],
  },
  {
    id: 'bheem-q7',
    slug: 'bheem-q7',
    name: 'Bheem Q7',
    shortName: 'Bheem Q7',
    badge: 'Utility scooter',
    category: 'utility',
    defaultBatteryLabel: 'Smart Fixed',
    imageUrl: null,
    imageNote:
      'Representative Bheem Q7 image. Confirm the final configuration and colour with your dealer.',
    variants: [
      {
        id: 'smart-fixed',
        label: 'Smart Fixed · LFP',
        batteryType: 'Smart Fixed',
        voltage: '72 V',
        price: 144990,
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

function getStartingPrice(model: PricingModel): number {
  if (!model.variants.length) return 0;
  return Math.min(...model.variants.map((v) => v.price));
}

export default function PricingClient() {
  const configuratorRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [models, setModels] = useState<PricingModel[]>(DEFAULT_MODELS);
  const [selectedModelId, setSelectedModelId] = useState<string>('flio-pro-v2');
  const [selectedVariantId, setSelectedVariantId] = useState<string>('graphene-48v');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  // Close configuration dropdown on outside click / Escape
  useEffect(() => {
    if (!dropdownOpen) return;
    const onDown = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onEsc);
    };
  }, [dropdownOpen]);

  // Optional live API hook
  useEffect(() => {
    if (!PRICING_API_URL) return;
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch(PRICING_API_URL, {
          signal: controller.signal,
          cache: 'no-store',
        });
        if (!res.ok) return;
        const json = await res.json();
        if (Array.isArray(json?.models) && json.models.length > 0) {
          setModels(json.models);
        }
      } catch {
        // Keep fallback catalogue
      }
    }
    load();
    return () => controller.abort();
  }, []);

  const activeModel = useMemo(
    () => models.find((m) => m.id === selectedModelId) ?? models[0],
    [models, selectedModelId]
  );

  const activeVariant = useMemo(
    () =>
      activeModel.variants.find((v) => v.id === selectedVariantId) ??
      activeModel.variants[0],
    [activeModel, selectedVariantId]
  );

  const globalStart = useMemo(() => {
    const cheapestModel = [...models].sort(
      (a, b) => getStartingPrice(a) - getStartingPrice(b)
    )[0];
    return {
      price: getStartingPrice(cheapestModel),
      label: `${cheapestModel.name} · ${cheapestModel.defaultBatteryLabel}`,
    };
  }, [models]);

  const totalConfigurations = useMemo(
    () => models.reduce((sum, m) => sum + m.variants.length, 0),
    [models]
  );

  const handleSelectModel = (model: PricingModel, scrollUp = false) => {
    setSelectedModelId(model.id);
    setSelectedVariantId(model.variants[0]?.id ?? '');
    setDropdownOpen(false);
    if (scrollUp && configuratorRef.current) {
      configuratorRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeImage = activeVariant.imageUrl || activeModel.imageUrl;

  const selectedConfigLabel = [
    activeModel.name,
    activeVariant.label.split(' · ')[0],
    activeVariant.voltage,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className="min-h-screen w-full bg-white text-[#101814]">
      {/* =================================================================
1. HERO BAND (SOFT SAGE CREAM)
         ================================================================= */}
      <section className="w-full bg-[#EFF3EC] border-b border-[#E1E7DC]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {/* Left Copy */}
            <div className="md:col-span-8">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#4C6155]">
                Find your electric everyday
              </p>
              <h1 className="mt-4 text-[48px] sm:text-[72px] font-medium tracking-[-0.03em] leading-[1.05] text-[#101814]">
                Your next ride.
                <span className="block text-[#1F4532]">Clearly priced.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg sm:text-[19px] leading-relaxed text-[#55645B]">
                Explore official MRP by model and configuration. Find your fit,
                then get an on-road quote for your location.
              </p>
              <button
                type="button"
                onClick={() =>
                  configuratorRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className="mt-7 inline-flex items-center border-b-2 border-[#1F4532] pb-0.5 text-base sm:text-[17px] font-medium text-[#1F4532] hover:opacity-80 cursor-pointer"
              >
                Explore prices
              </button>
            </div>

            {/* Right Starting Price Callout */}
            <div className="md:col-span-4 md:border-l md:border-[#DCE4D7] md:pl-10 pt-1">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1F4532] shadow-sm border border-[#DCE4D7]">
                <ReceiptText className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#5B6B61]">
                The range starts at
              </p>
              <p className="mt-1.5 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-[#101814]">
                {formatInr(globalStart.price)}
              </p>
              <p className="mt-3 text-[15px] text-[#55645B]">{globalStart.label}</p>
              <span className="mt-3.5 inline-flex items-center rounded-full border border-[#CFD9CA] bg-white px-3.5 py-1 text-[13px] font-medium text-[#35483D]">
                Official MRP
              </span>
              <p className="mt-3 text-sm text-[#6A7970]">
                Final on-road price confirmed in your quote.
              </p>
            </div>
          </div>

          {/* Snapshot Meta Bar */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#DCE4D7] pt-6 text-sm text-[#5D6C63]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1F4532]">
              <Check className="h-4 w-4" />
              {models.length} models · {totalConfigurations} configurations
            </span>
            <span>Price snapshot: 14 December 2026</span>
            <span>Effective: 23 October 2026</span>
          </div>
        </div>
      </section>

      {/* =================================================================
2. "A PRICE FOR YOUR PLANS." MODEL CONFIGURATOR
         ================================================================= */}
      <section
        ref={configuratorRef}
        className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-16 pb-14 sm:pt-24 sm:pb-18"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5C6E63]">
              Choose your ride
            </p>
            <h2 className="mt-2 text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-[#101814]">
              A price for your plans.
            </h2>
          </div>
          <p className="text-base text-[#64736A] sm:text-right sm:pb-1 sm:whitespace-nowrap">
            Select a model. Explore its configurations.
          </p>
        </div>

        {/* Model Pill Selector */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {models.map((model) => {
            const isActive = model.id === activeModel.id;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => handleSelectModel(model)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-6 py-2.5 text-[15px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#1F4532] bg-[#1F4532] text-white'
                    : 'border-[#DCE4D8] bg-white text-[#2C3A32] hover:border-[#1F4532]/50'
                }`}
              >
                <span>{model.shortName}</span>
                {isActive && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Showcase Card */}
        <div className="mt-7 rounded-2xl border border-[#DCE4D8] bg-white p-5 sm:p-8 shadow-[0_14px_40px_-22px_rgba(16,24,20,0.14)]">
          <div className="grid grid-cols-1 gap-8 lg:gap-12 md:grid-cols-12 md:items-stretch">
            {/* Left Image Panel — Bigger & Full Height */}
            <div className="md:col-span-6 rounded-2xl bg-[#EDF2E9] p-6 sm:p-9 flex flex-col justify-between min-h-[380px] sm:min-h-[480px] lg:min-h-[520px]">
              <div>
                <span className="inline-flex rounded-full border border-[#CFD9CA] bg-white px-4 py-1.5 text-[13px] font-medium text-[#35483D]">
                  {activeModel.badge}
                </span>
              </div>

              <div className="my-8 flex flex-1 items-center justify-center">
                {activeImage ? (
                  <img
                    src={activeImage}
                    alt={activeModel.name}
                    className="max-h-80 sm:max-h-[360px] w-full object-contain drop-shadow-lg"
                  />
                ) : (
                  <div className="text-center">
                    <p className="text-4xl sm:text-5xl font-semibold tracking-[0.14em] uppercase text-[#4B5F53]">
                      {activeModel.name}
                    </p>
                    <p className="mt-2.5 text-[15px] text-[#6B7B71]">
                      Add imageUrl in PricingClient.tsx
                    </p>
                  </div>
                )}
              </div>

              <p className="text-center text-sm text-[#64736A] max-w-md mx-auto">
                {activeModel.imageNote}
              </p>
            </div>

            {/* Right Configuration Details */}
            <div className="md:col-span-6 flex flex-col justify-between py-2 px-1 sm:px-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F7065]">
                  Your selected model
                </p>
                <h3 className="mt-2 text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-[#101814]">
                  {activeModel.name}
                </h3>
                <p className="mt-2 text-base text-[#66756C]">
                  {activeModel.variants.length}{' '}
                  {activeModel.variants.length === 1
                    ? 'published configuration'
                    : 'published configurations'}
                </p>

                {/* Configuration Dropdown */}
                <div className="mt-7">
                  <label className="block text-sm font-medium text-[#4A5A51] mb-2">
                    Choose your configuration
                  </label>
                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      className="flex w-full items-center justify-between rounded-xl border border-[#D4DDD0] bg-white px-4 py-3.5 text-base font-medium text-[#101814] transition hover:border-[#1F4532] cursor-pointer"
                    >
                      <span>{activeVariant.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#5D6C63] transition-transform ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#D8E1D4] bg-white p-1.5 shadow-lg">
                        {activeModel.variants.map((v) => {
                          const isSelected = v.id === activeVariant.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => {
                                setSelectedVariantId(v.id);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] cursor-pointer ${
                                isSelected
                                  ? 'bg-[#EFF3EC] font-semibold text-[#1F4532]'
                                  : 'text-[#1E2B24] hover:bg-[#F5F8F4]'
                              }`}
                            >
                              <span>{v.label}</span>
                              <span className="text-sm tabular-nums text-[#5D6C63]">
                                {formatInr(v.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Spec Summary Row */}
                <div className="mt-6 grid grid-cols-2 gap-5 border-b border-[#E6EBE4] pb-6">
                  <div>
                    <p className="text-sm text-[#66756C]">Battery type</p>
                    <p className="mt-1 text-lg font-medium text-[#101814]">
                      {activeVariant.batteryType ?? 'Standard'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#66756C]">Voltage</p>
                    <p className="mt-1 text-lg font-medium text-[#101814]">
                      {activeVariant.voltage ?? '—'}
                    </p>
                  </div>
                </div>

                {/* Price Readout */}
                <div className="mt-6">
                  <p className="text-sm text-[#5F7065]">Official MRP</p>
                  <p className="mt-1 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-[#101814]">
                    {formatInr(activeVariant.price)}
                  </p>
                  <p className="mt-2.5 text-sm text-[#6A7970]">
                    Final on-road price confirmed by your dealer.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 space-y-3.5">
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#1F4532] px-6 py-4 text-base font-medium text-white transition hover:bg-[#173628]"
                >
                  Request an on-road quote
                </button>

                <div className="flex flex-col items-center gap-1.5">
                  <Link
                    href="/findozo"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1F4532] hover:underline underline-offset-4"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Find Ozotec near you</span>
                  </Link>
                  <p className="text-center text-sm text-[#7A8880]">
                    Confirm battery capacity, approved charger and included
                    equipment in your quote.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fine Print Note */}
        <p className="mt-5 flex items-start gap-2.5 text-sm text-[#6B7A71]">
          <Info className="h-4 w-4 shrink-0 mt-1 text-[#5D6C63]" />
          <span>
            Prices are a dated snapshot of Ozotec's official catalogue. Select
            the exact model and configuration above; brochure specifications on
            other pages may describe a different configuration.
          </span>
        </p>
      </section>

      {/* =================================================================
3. "MEET YOUR STARTING POINTS." 5-CARD GRID
         ================================================================= */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-8 pb-18 sm:pb-24">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5C6E63]">
              The range at a glance
            </p>
            <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-[#101814]">
              Meet your starting points.
            </h2>
          </div>
          <p className="text-base text-[#64736A] sm:text-right sm:pb-1 sm:whitespace-nowrap">
            Official MRP for each model's entry configuration.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {models.map((model) => {
            const isSelected = model.id === activeModel.id;
            const startPrice = getStartingPrice(model);

            return (
              <div
                key={model.id}
                onClick={() => handleSelectModel(model, true)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border bg-white p-5 transition-all ${
                  isSelected
                    ? 'border-[#1F4532] ring-1 ring-[#1F4532]/20 shadow-sm'
                    : 'border-[#DCE4D8] hover:border-[#1F4532]/50'
                }`}
              >
                <div>
                  <div className="flex h-36 items-center justify-center rounded-xl bg-[#F4F7F2] overflow-hidden">
                    {model.imageUrl ? (
                      <img
                        src={model.imageUrl}
                        alt={model.name}
                        className="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#7A8A80]">
                        {model.shortName}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-[#101814]">
                    {model.name}
                  </h3>
                  <p className="text-sm text-[#69786F]">
                    {model.defaultBatteryLabel}
                  </p>

                  <p className="mt-4 text-[13px] text-[#6B7A71]">
                    Official MRP from
                  </p>
                  <p className="text-[24px] font-semibold tabular-nums text-[#101814]">
                    {formatInr(startPrice)}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E8EDE5] pt-3">
                  <span className="text-sm font-medium text-[#1F4532] group-hover:underline">
                    See configurations
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-[#6B7A71]">
          Images represent the model family. Equipment, colour and configuration
          are confirmed with your dealer.
        </p>
      </section>

      {/* =================================================================
4. "FROM PUBLISHED PRICE TO YOUR QUOTE." BAND
         ================================================================= */}
      <section className="w-full bg-[#EFF3EC] border-y border-[#E1E7DC] py-18 sm:py-22">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5C6E63]">
                Know what comes next
              </p>
              <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-[#101814]">
                From published price to your quote.
              </h2>
            </div>
            <p className="text-base text-[#64736A] sm:text-right sm:pb-1 sm:whitespace-nowrap">
              A clear conversation before you decide.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                title: 'Your selected configuration',
                body: 'Start with the official MRP shown here. Your enquiry includes the exact model and configuration you have chosen.',
              },
              {
                title: 'Your on-road total',
                body: 'Your dealer confirms registration, insurance, accessories and any location-dependent charges in an itemised quote.',
              },
              {
                title: 'Your ownership details',
                body: 'Review the battery, charger, warranty and availability. Ask about finance options and any incentives applicable to your purchase.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-t border-[#CFD9CA] pt-6"
              >
                <h3 className="text-lg sm:text-[19px] font-semibold text-[#101814]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#58685E]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
5. "A LITTLE MORE CLARITY." 3-CARD ROW
         ================================================================= */}
      <section className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 pt-18 pb-22 sm:pt-22 sm:pb-26">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#5C6E63]">
          Feel ready for electric
        </p>
        <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-[#101814]">
          A little more clarity.
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            href="/compare"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] bg-white p-6 transition hover:border-[#1F4532]/50 hover:shadow-sm"
          >
            <Calculator className="h-6 w-6 shrink-0 mt-0.5 text-[#1F4532]" />
            <div>
              <h3 className="text-lg font-semibold text-[#101814]">
                Explore running costs
              </h3>
              <p className="mt-1 text-[15px] text-[#64736A]">
                Compare electricity and petrol for your daily ride.
              </p>
            </div>
          </Link>

          <Link
            href="/faqs"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] bg-white p-6 transition hover:border-[#1F4532]/50 hover:shadow-sm"
          >
            <HelpCircle className="h-6 w-6 shrink-0 mt-0.5 text-[#1F4532]" />
            <div>
              <h3 className="text-lg font-semibold text-[#101814]">
                Find your answers
              </h3>
              <p className="mt-1 text-[15px] text-[#64736A]">
                Charging, battery care and everyday ownership.
              </p>
            </div>
          </Link>

          <Link
            href="/support"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] bg-white p-6 transition hover:border-[#1F4532]/50 hover:shadow-sm"
          >
            <Headphones className="h-6 w-6 shrink-0 mt-0.5 text-[#1F4532]" />
            <div>
              <h3 className="text-lg font-semibold text-[#101814]">
                Talk to Ozotec
              </h3>
              <p className="mt-1 text-[15px] text-[#64736A]">
                Get help choosing a configuration that fits.
              </p>
            </div>
          </Link>
        </div>

        {/* Source Footer */}
        <footer className="mt-14 flex items-start gap-2.5 border-t border-[#E6EBE4] pt-6 text-sm text-[#6B7A71]">
          <FileText className="h-4 w-4 shrink-0 mt-1 text-[#5D6C63]" />
          <p>
            Source:{' '}
            <span className="underline underline-offset-2">
              Ozotec official pricing catalogue
            </span>
            . Snapshot reviewed 14 December 2026; listed prices effective 23
            October 2026. Prices use the catalogue's default location basis.
            Confirm current pricing and the final on-road total before purchase.
          </p>
        </footer>
      </section>

      {/* Quote Request Modal */}
      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        selectedConfig={selectedConfigLabel}
      />
    </div>
  );
}