'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  Check,
  ChevronDown,
  FileText,
  FlaskConical,
  Headphones,
  HelpCircle,
  Info,
  MapPin,
  ReceiptText,
  X,
} from 'lucide-react';
import ConsentCheckboxes from '@/components/shell/ConsentCheckboxes';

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

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedConfig: string; // e.g. "Flio Pro V2 · Graphene 48V · 48 V"
}

function QuoteModal({ isOpen, onClose, selectedConfig }: QuoteModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    pinCode: '',
    notes: '',
    name: '',
    phone: '',
    email: '',
    agreeContact: false,
    agreeOffers: false,
  });

  if (!isOpen) return null;

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-white dark:bg-black shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-transparent dark:border-white/25 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-950 dark:text-white transition hover:bg-[#E7ECE2] dark:hover:bg-white/10"
        >
          <X className="h-5 w-5 stroke-[1.8]" />
        </button>

        <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
          <span className="mb-2 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
            Explore the experience
          </span>
          <h2
            id="quote-modal-title"
            className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[28px]"
          >
            Get a price &amp; finance quote
          </h2>
          <p className="mb-5 text-[14px] text-neutral-600 dark:text-white">
            Tell us a little about your plans. We&apos;ll help you find your fit.
          </p>

          {/* Test Mode Banner */}
          <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] dark:border-white/25 bg-[#F3F7EC] dark:bg-neutral-950 px-4 py-3.5 text-[13.5px] leading-[1.5] text-neutral-700 dark:text-white">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
            <span>
              Test mode. This form won&apos;t send your details or create a real
              booking.
            </span>
          </div>

          {/* 3-Step Indicator */}
          <div className="mb-7 flex items-center justify-between gap-2">
            {[
              { id: 1 as const, label: 'Your plans' },
              { id: 2 as const, label: 'Your details' },
              { id: 3 as const, label: 'Review' },
            ].map((s) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                      isActive || isDone
                        ? 'bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black'
                        : 'border border-[#D5DDD1] dark:border-white/30 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-600 dark:text-white'
                    }`}
                  >
                    {s.id}
                  </span>
                  <span
                    className={`text-[13px] font-medium ${
                      isActive
                        ? 'text-[#1F4532] dark:text-[#52B788]'
                        : 'text-neutral-500 dark:text-white/75'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Step 1: Selected Configuration + PIN + Notes */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                  Selected configuration
                </p>
                <p className="text-[15px] font-semibold text-neutral-950 dark:text-white">
                  {selectedConfig || 'Standard Configuration'}
                </p>
                <p className="mt-1 text-[12.5px] text-neutral-600 dark:text-white/80">
                  Your selected pricing configuration is included in the request
                  below.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-pin"
                  className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                >
                  Your PIN code *
                </label>
                <input
                  id="quote-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="e.g. 641659"
                  value={form.pinCode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      pinCode: e.target.value.replace(/\D/g, ''),
                    }))
                  }
                  className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                />
                <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                  Helps us connect you with the right team.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                >
                  How can we help?{' '}
                  <span className="font-normal text-neutral-500 dark:text-white/70">
                    optional
                  </span>
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  placeholder="Tell us what you need help with."
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full resize-y rounded-2xl border border-[#4B634E] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none ring-1 ring-[#4B634E]/20 dark:ring-0 transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                />
              </div>

              <button
                type="button"
                disabled={form.pinCode.length < 6}
                onClick={() => setStep(2)}
                className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] py-3.5 text-[14.5px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C] disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Your Details + Terms & Conditions */}
          {step === 2 && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full name *"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
              />
              <input
                type="tel"
                placeholder="Phone number *"
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
              />
              <input
                type="email"
                placeholder="Email address *"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788]"
              />

              <ConsentCheckboxes
                agreeContact={form.agreeContact}
                agreeOffers={form.agreeOffers}
                onChange={(field, value) =>
                  setForm((prev) => ({ ...prev, [field]: value }))
                }
              />

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 cursor-pointer rounded-full border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 py-3.5 text-[14px] font-medium text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!form.agreeContact}
                  onClick={() => setStep(3)}
                  className="w-2/3 cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C] disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl border border-[#E4EADF] dark:border-white/25 bg-[#F8FAF7] dark:bg-neutral-950 p-4 text-[13.5px] text-neutral-950 dark:text-white">
                <p>
                  <strong>Configuration:</strong> {selectedConfig}
                </p>
                <p>
                  <strong>PIN Code:</strong> {form.pinCode || '—'}
                </p>
                {form.notes && (
                  <p>
                    <strong>Notes:</strong> {form.notes}
                  </p>
                )}
                <p>
                  <strong>Name:</strong> {form.name || '—'}
                </p>
                <p>
                  <strong>Phone:</strong> {form.phone || '—'}
                </p>
                <p>
                  <strong>Email:</strong> {form.email || '—'}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 cursor-pointer rounded-full border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 py-3.5 text-[14px] font-medium text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-2/3 cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                >
                  Done (Test Mode)
                </button>
              </div>
            </div>
          )}

          <p className="mt-4 text-center text-[12px] text-neutral-600 dark:text-white/80">
            Preview only · No personal details are saved
          </p>
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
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
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950 text-neutral-950 dark:text-white transition-colors duration-200">
      {/* =================================================================
          1. HERO BAND
         ================================================================= */}
      <section className="w-full border-b border-[#E1E7DC] dark:border-white/25 bg-[#EFF3EC] dark:bg-black transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {/* Left Copy */}
            <div className="md:col-span-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
                Find your electric everyday
              </p>
              <h1 className="mt-4 text-[48px] sm:text-[72px] font-medium tracking-[-0.03em] leading-[1.05] text-neutral-950 dark:text-white">
                Your next ride.
                <span className="block text-[#1F4532] dark:text-[#52B788]">
                  Clearly priced.
                </span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg sm:text-[19px] leading-relaxed text-neutral-600 dark:text-white">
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
                className="mt-7 inline-flex cursor-pointer items-center border-b-2 border-[#1F4532] dark:border-[#52B788] pb-0.5 text-base sm:text-[17px] font-medium text-[#1F4532] dark:text-[#52B788] transition hover:opacity-80"
              >
                Explore prices
              </button>
            </div>

            {/* Right Starting Price Callout */}
            <div className="pt-1 md:col-span-4 md:border-l md:border-[#DCE4D7] dark:md:border-white/25 md:pl-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#DCE4D7] dark:border-white/25 bg-white dark:bg-neutral-950 text-[#1F4532] dark:text-[#52B788] shadow-sm">
                <ReceiptText className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
                The range starts at
              </p>
              <p className="mt-1.5 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-neutral-950 dark:text-white">
                {formatInr(globalStart.price)}
              </p>
              <p className="mt-3 text-[15px] text-neutral-600 dark:text-white">
                {globalStart.label}
              </p>
              <span className="mt-3.5 inline-flex items-center rounded-full border border-[#CFD9CA] dark:border-white/30 bg-white dark:bg-neutral-950 px-3.5 py-1 text-[13px] font-medium text-neutral-800 dark:text-white">
                Official MRP
              </span>
              <p className="mt-3 text-sm text-neutral-500 dark:text-white/80">
                Final on-road price confirmed in your quote.
              </p>
            </div>
          </div>

          {/* Snapshot Meta Bar */}
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#DCE4D7] dark:border-white/25 pt-6 text-sm text-neutral-600 dark:text-white">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#1F4532] dark:text-[#52B788]">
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
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
              Choose your ride
            </p>
            <h2 className="mt-2 text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
              A price for your plans.
            </h2>
          </div>
          <p className="text-base text-neutral-600 dark:text-white sm:text-right sm:pb-1 sm:whitespace-nowrap">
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
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-6 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'border-[#1F4532] dark:border-[#52B788] bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black'
                    : 'border-[#DCE4D8] dark:border-white/30 bg-white dark:bg-black text-neutral-950 dark:text-white hover:border-[#1F4532]/50 dark:hover:border-[#52B788]'
                }`}
              >
                <span>{model.shortName}</span>
                {isActive && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>

        {/* Main 2-Column Showcase Card */}
        <div className="mt-7 rounded-2xl border border-[#DCE4D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-5 sm:p-8 shadow-[0_14px_40px_-22px_rgba(16,24,20,0.14)]">
          <div className="grid grid-cols-1 gap-8 lg:gap-12 md:grid-cols-12 md:items-stretch">
            {/* Left Image Panel */}
            <div className="md:col-span-6 flex min-h-[380px] sm:min-h-[480px] lg:min-h-[520px] flex-col justify-between rounded-2xl border border-transparent dark:border-white/25 bg-[#EDF2E9] dark:bg-neutral-950 p-6 sm:p-9">
              <div>
                <span className="inline-flex rounded-full border border-[#CFD9CA] dark:border-white/30 bg-white dark:bg-black px-4 py-1.5 text-[13px] font-medium text-[#1F4532] dark:text-[#52B788]">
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
                    <p className="text-4xl sm:text-5xl font-semibold tracking-[0.14em] uppercase text-[#4B5F53] dark:text-white">
                      {activeModel.name}
                    </p>
                    <p className="mt-2.5 text-[15px] text-neutral-500 dark:text-white/70">
                      Add imageUrl in PricingPage.tsx
                    </p>
                  </div>
                )}
              </div>

              <p className="mx-auto max-w-md text-center text-sm text-neutral-600 dark:text-white/80">
                {activeModel.imageNote}
              </p>
            </div>

            {/* Right Configuration Details */}
            <div className="md:col-span-6 flex flex-col justify-between py-2 px-1 sm:px-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
                  Your selected model
                </p>
                <h3 className="mt-2 text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                  {activeModel.name}
                </h3>
                <p className="mt-2 text-base text-neutral-600 dark:text-white">
                  {activeModel.variants.length}{' '}
                  {activeModel.variants.length === 1
                    ? 'published configuration'
                    : 'published configurations'}
                </p>

                {/* Configuration Dropdown */}
                <div className="mt-7">
                  <label className="mb-2 block text-sm font-medium text-neutral-700 dark:text-white">
                    Choose your configuration
                  </label>
                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#D4DDD0] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-base font-medium text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788]"
                    >
                      <span>{activeVariant.label}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-neutral-500 dark:text-white transition-transform ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl border border-[#D8E1D4] dark:border-white/30 bg-white dark:bg-neutral-950 p-1.5 shadow-lg">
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
                              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[15px] transition ${
                                isSelected
                                  ? 'bg-[#EFF3EC] dark:bg-[#131C17] font-semibold text-[#1F4532] dark:text-[#52B788]'
                                  : 'text-neutral-900 dark:text-white hover:bg-[#F5F8F4] dark:hover:bg-white/10'
                              }`}
                            >
                              <span>{v.label}</span>
                              <span className="text-sm tabular-nums text-neutral-600 dark:text-white/80">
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
                <div className="mt-6 grid grid-cols-2 gap-5 border-b border-[#E6EBE4] dark:border-white/25 pb-6">
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-white/80">
                      Battery type
                    </p>
                    <p className="mt-1 text-lg font-medium text-neutral-950 dark:text-white">
                      {activeVariant.batteryType ?? 'Standard'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-white/80">
                      Voltage
                    </p>
                    <p className="mt-1 text-lg font-medium text-neutral-950 dark:text-white">
                      {activeVariant.voltage ?? '—'}
                    </p>
                  </div>
                </div>

                {/* Price Readout */}
                <div className="mt-6">
                  <p className="text-sm text-neutral-600 dark:text-white/80">
                    Official MRP
                  </p>
                  <p className="mt-1 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-neutral-950 dark:text-white">
                    {formatInr(activeVariant.price)}
                  </p>
                  <p className="mt-2.5 text-sm text-neutral-500 dark:text-white/80">
                    Final on-road price confirmed by your dealer.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 space-y-3.5">
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-4 text-base font-medium text-white dark:text-black transition hover:bg-[#173628] dark:hover:bg-[#40916C]"
                >
                  Request an on-road quote
                </button>

                <div className="flex flex-col items-center gap-1.5">
                  <Link
                    href="/findozo"
                    className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1F4532] dark:text-[#52B788] underline-offset-4 hover:underline"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Find Ozotec near you</span>
                  </Link>
                  <p className="text-center text-sm text-neutral-500 dark:text-white/80">
                    Confirm battery capacity, approved charger and included
                    equipment in your quote.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Fine Print Note */}
        <p className="mt-5 flex items-start gap-2.5 text-sm text-neutral-600 dark:text-white/85">
          <Info className="mt-1 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
          <span>
            Prices are a dated snapshot of Ozotec&apos;s official catalogue.
            Select the exact model and configuration above; brochure
            specifications on other pages may describe a different
            configuration.
          </span>
        </p>
      </section>

      {/* =================================================================
          3. "MEET YOUR STARTING POINTS." 5-CARD GRID
         ================================================================= */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-8 pb-18 sm:pb-24">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
              The range at a glance
            </p>
            <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
              Meet your starting points.
            </h2>
          </div>
          <p className="text-base text-neutral-600 dark:text-white sm:text-right sm:pb-1 sm:whitespace-nowrap">
            Official MRP for each model&apos;s entry configuration.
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
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border bg-white dark:bg-black p-5 transition-all ${
                  isSelected
                    ? 'border-[#1F4532] dark:border-[#52B788] ring-1 ring-[#1F4532]/20 dark:ring-[#52B788]/40 shadow-sm'
                    : 'border-[#DCE4D8] dark:border-white/30 hover:border-[#1F4532]/50 dark:hover:border-[#52B788]'
                }`}
              >
                <div>
                  <div className="flex h-36 items-center justify-center overflow-hidden rounded-xl border border-transparent dark:border-white/20 bg-[#F4F7F2] dark:bg-neutral-950">
                    {model.imageUrl ? (
                      <img
                        src={model.imageUrl}
                        alt={model.name}
                        className="max-h-32 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-white/80">
                        {model.shortName}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-neutral-950 dark:text-white">
                    {model.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-white/80">
                    {model.defaultBatteryLabel}
                  </p>

                  <p className="mt-4 text-[13px] text-neutral-500 dark:text-white/75">
                    Official MRP from
                  </p>
                  <p className="text-[24px] font-semibold tabular-nums text-neutral-950 dark:text-white">
                    {formatInr(startPrice)}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#E8EDE5] dark:border-white/20 pt-3">
                  <span className="text-sm font-medium text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                    See configurations
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 text-sm text-neutral-500 dark:text-white/80">
          Images represent the model family. Equipment, colour and configuration
          are confirmed with your dealer.
        </p>
      </section>

      {/* =================================================================
          4. "FROM PUBLISHED PRICE TO YOUR QUOTE." BAND
         ================================================================= */}
      <section className="w-full border-y border-[#E1E7DC] dark:border-white/25 bg-[#EFF3EC] dark:bg-black py-18 sm:py-22 transition-colors duration-200">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
                Know what comes next
              </p>
              <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
                From published price to your quote.
              </h2>
            </div>
            <p className="text-base text-neutral-600 dark:text-white sm:text-right sm:pb-1 sm:whitespace-nowrap">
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
                className="border-t border-[#CFD9CA] dark:border-white/25 pt-6"
              >
                <h3 className="text-lg sm:text-[19px] font-semibold text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-600 dark:text-white">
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
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-18 pb-22 sm:pt-22 sm:pb-26">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
          Feel ready for electric
        </p>
        <h2 className="mt-1.5 text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white">
          A little more clarity.
        </h2>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            href="/compare"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-6 transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm"
          >
            <Calculator className="mt-0.5 h-6 w-6 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
            <div>
              <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                Explore running costs
              </h3>
              <p className="mt-1 text-[15px] text-neutral-600 dark:text-white">
                Compare electricity and petrol for your daily ride.
              </p>
            </div>
          </Link>

          <Link
            href="/faqs"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-6 transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm"
          >
            <HelpCircle className="mt-0.5 h-6 w-6 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
            <div>
              <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                Find your answers
              </h3>
              <p className="mt-1 text-[15px] text-neutral-600 dark:text-white">
                Charging, battery care and everyday ownership.
              </p>
            </div>
          </Link>

          <Link
            href="/support"
            className="flex items-start gap-4 rounded-2xl border border-[#DCE4D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-6 transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm"
          >
            <Headphones className="mt-0.5 h-6 w-6 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
            <div>
              <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                Talk to Ozotec
              </h3>
              <p className="mt-1 text-[15px] text-neutral-600 dark:text-white">
                Get help choosing a configuration that fits.
              </p>
            </div>
          </Link>
        </div>

        {/* Source Footer */}
        <footer className="mt-14 flex items-start gap-2.5 border-t border-[#E6EBE4] dark:border-white/25 pt-6 text-sm text-neutral-600 dark:text-white/85">
          <FileText className="mt-1 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]" />
          <p>
            Source:{' '}
            <span className="underline underline-offset-2">
              Ozotec official pricing catalogue
            </span>
            . Snapshot reviewed 14 December 2026; listed prices effective 23
            October 2026. Prices use the catalogue&apos;s default location basis.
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