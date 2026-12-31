'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calculator,
  Check,
  ChevronDown,
  FileText,
  FlaskConical,
  Headphones,
  HelpCircle,
  MapPin,
  ReceiptText,
  X,
} from 'lucide-react';
import ConsentCheckboxes from '@/components/shell/ConsentCheckboxes';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';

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
    id: 'flio-neo',
    name: 'Flio Neo',
    shortName: 'Flio Neo',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 60V',
    imageUrl: '/images/vehicles/flio-neo/shades/powder-blue.png',
    imageNote: 'Representative image.',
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
    id: 'flio-pro',
    name: 'Flio Pro',
    shortName: 'Flio Pro',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 48V',
    imageUrl: '/images/vehicles/flio-pro/flioprosilver.png',
    imageNote: 'Representative image.',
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
    id: 'flio-max',
    name: 'Flio Max',
    shortName: 'Flio Max',
    badge: 'Everyday scooter',
    category: 'everyday',
    defaultBatteryLabel: 'Graphene 60V',
    imageUrl: '/images/vehicles/flio-max/shades/white.png',
    imageNote: 'Representative image.',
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
    id: 'bheem-plus-shakthi',
    name: 'Bheem Plus Shakthi',
    shortName: 'Bheem Plus Shakthi',
    badge: 'Utility moped',
    category: 'utility',
    defaultBatteryLabel: 'Smart Fixed',
    imageUrl: '/images/vehicles/bheem/ozo-bheem.png',
    imageNote: 'Representative image.',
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
        label: 'Smart Fixed Plus · 72V',
        batteryType: 'Smart Fixed',
        voltage: '72 V',
        price: 118990,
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
  selectedConfig: string;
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
        className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.24)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F3F4F6] text-black transition hover:bg-neutral-200"
        >
          <X className="h-5 w-5 stroke-[1.8]" />
        </button>

        <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
          <h2
            id="quote-modal-title"
            className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-black sm:text-[28px]"
          >
            Get a quote
          </h2>
          <p className="mb-5 text-[14px] text-neutral-600">
            {selectedConfig || 'Standard Configuration'}
          </p>

          <div className="mb-6 flex items-start gap-3 rounded-2xl bg-[#F3F4F6] px-4 py-3 text-[13px] text-neutral-700">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-black" />
            <span>Test mode. No booking is created.</span>
          </div>

          <div className="mb-6 flex items-center justify-between gap-2">
            {[
              { id: 1 as const, label: 'Plans' },
              { id: 2 as const, label: 'Details' },
              { id: 3 as const, label: 'Review' },
            ].map((s) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                      isActive || isDone
                        ? 'bg-black text-white'
                        : 'bg-[#F3F4F6] text-neutral-600'
                    }`}
                  >
                    {s.id}
                  </span>
                  <span
                    className={`text-[13px] font-medium ${
                      isActive ? 'text-black' : 'text-neutral-500'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="quote-pin"
                  className="mb-2 block text-[14px] font-medium text-black"
                >
                  PIN code *
                </label>
                <input
                  id="quote-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="641659"
                  value={form.pinCode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      pinCode: e.target.value.replace(/\D/g, ''),
                    }))
                  }
                  className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-black placeholder:text-neutral-400 outline-none transition focus:bg-neutral-200/80"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="mb-2 block text-[14px] font-medium text-black"
                >
                  Notes
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full resize-y rounded-2xl bg-[#F3F4F6] px-4 py-3 text-[15px] text-black outline-none transition focus:bg-neutral-200/80"
                />
              </div>

              <button
                type="button"
                disabled={form.pinCode.length < 6}
                onClick={() => setStep(2)}
                className="w-full cursor-pointer rounded-full bg-black py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full name *"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
              />
              <input
                type="tel"
                placeholder="Phone number *"
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
              />
              <input
                type="email"
                placeholder="Email address *"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-2xl bg-[#F3F4F6] px-4 py-3.5 text-[15px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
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
                  className="w-1/3 cursor-pointer rounded-full bg-[#F3F4F6] py-3.5 text-[14px] font-medium text-black transition hover:bg-neutral-200"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!form.agreeContact}
                  onClick={() => setStep(3)}
                  className="w-2/3 cursor-pointer rounded-full bg-black py-3.5 text-[14px] font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl bg-[#F3F4F6] p-4 text-[13.5px] text-black">
                <p>
                  <strong>Configuration:</strong> {selectedConfig}
                </p>
                <p>
                  <strong>PIN:</strong> {form.pinCode || '—'}
                </p>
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
                  className="w-1/3 cursor-pointer rounded-full bg-[#F3F4F6] py-3.5 text-[14px] font-medium text-black transition hover:bg-neutral-200"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-2/3 cursor-pointer rounded-full bg-black py-3.5 text-[14px] font-semibold text-white transition hover:bg-neutral-800"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PricingPage() {
  const configuratorRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [models, setModels] = useState<PricingModel[]>(DEFAULT_MODELS);
  const [selectedModelId, setSelectedModelId] = useState<string>('flio-pro');
  const [selectedVariantId, setSelectedVariantId] =
    useState<string>('graphene-48v');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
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
      configuratorRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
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
    <div className="min-h-screen w-full bg-[#F3F4F6] text-black">
      {/* 1. HERO */}
      <section className="w-full bg-[#F3F4F6]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-20 sm:pb-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            <AnimatedContent
              distance={35}
              direction="vertical"
              duration={0.7}
              className="md:col-span-8"
            >
              <h1 className="text-[48px] sm:text-[72px] font-medium tracking-[-0.03em] leading-[1.05] text-black">
                <SplitText
                  text="Your next ride."
                  className="block text-black"
                  delay={30}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.1}
                  textAlign="left"
                />
                <SplitText
                  text="Clearly priced."
                  className="block text-neutral-500"
                  delay={40}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.1}
                  textAlign="left"
                />
              </h1>
              <button
                type="button"
                onClick={() =>
                  configuratorRef.current?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
                }
                className="mt-7 inline-flex cursor-pointer items-center rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Explore prices
              </button>
            </AnimatedContent>

            <AnimatedContent
              distance={35}
              direction="vertical"
              duration={0.7}
              delay={0.08}
              className="pt-1 md:col-span-4 md:border-l md:border-black/10 md:pl-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <ReceiptText className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Starts at
              </p>
              <p className="mt-1.5 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-black">
                {formatInr(globalStart.price)}
              </p>
              <p className="mt-3 text-[15px] text-neutral-600">
                {globalStart.label}
              </p>
            </AnimatedContent>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-black/10 pt-6 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-1.5 font-medium text-black">
              <Check className="h-4 w-4" />
              {models.length} models · {totalConfigurations} variants
            </span>
            <span>Effective 23 October 2026</span>
          </div>
        </div>
      </section>

      {/* 2. CONFIGURATOR */}
      <section
        ref={configuratorRef}
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-18"
      >
        <h2 className="text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-black">
          <SplitText
            text="Configure your model."
            className="block"
            delay={25}
            duration={0.55}
            ease="power3.out"
            threshold={0.15}
            textAlign="left"
          />
        </h2>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {models.map((model) => {
            const isActive = model.id === activeModel.id;
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => handleSelectModel(model)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-6 py-2.5 text-[15px] font-medium transition-colors ${
                  isActive
                    ? 'bg-black text-white shadow-xs'
                    : 'bg-white text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-neutral-100'
                }`}
              >
                <span>{model.shortName}</span>
                {isActive && <Check className="h-4 w-4" />}
              </button>
            );
          })}
        </div>

        <AnimatedContent distance={35} direction="vertical" duration={0.7}>
          <div className="mt-7 rounded-[28px] bg-white p-5 sm:p-8 shadow-[0_14px_40px_-22px_rgba(0,0,0,0.12)]">
            <div className="grid grid-cols-1 gap-8 lg:gap-12 md:grid-cols-12 md:items-stretch">
              <div className="md:col-span-6 relative flex min-h-[380px] sm:min-h-[480px] lg:min-h-[520px] flex-col justify-between overflow-hidden rounded-2xl bg-[#F3F4F6] p-6 sm:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[56px] sm:text-[84px] font-bold tracking-[-0.04em] uppercase text-black/[0.04]"
                >
                  {activeModel.shortName}
                </span>

                <div className="relative z-10">
                  <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-black shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    {activeModel.badge}
                  </span>
                </div>

                <div className="relative z-10 my-8 flex flex-1 items-center justify-center">
                  {activeImage ? (
                    <img
                      src={activeImage}
                      alt={activeModel.name}
                      className="max-h-80 sm:max-h-[360px] w-full object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.14)]"
                    />
                  ) : (
                    <p className="text-3xl sm:text-5xl font-semibold tracking-[0.1em] uppercase text-black/80">
                      {activeModel.name}
                    </p>
                  )}
                </div>

                <p className="relative z-10 text-center text-xs text-neutral-500">
                  {activeModel.imageNote}
                </p>
              </div>

              <div className="md:col-span-6 flex flex-col justify-between py-2 px-1 sm:px-3">
                <div>
                  <h3 className="text-4xl sm:text-[48px] font-medium tracking-[-0.025em] text-black">
                    {activeModel.name}
                  </h3>

                  <div className="mt-7">
                    <label className="mb-2 block text-sm font-medium text-neutral-700">
                      Configuration
                    </label>
                    <div ref={dropdownRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setDropdownOpen((o) => !o)}
                        className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#F3F4F6] px-4 py-3.5 text-base font-medium text-black transition hover:bg-neutral-200/80"
                      >
                        <span>{activeVariant.label}</span>
                        <ChevronDown
                          className={`h-5 w-5 text-neutral-600 transition-transform ${
                            dropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {dropdownOpen && (
                        <div className="absolute left-0 right-0 z-30 mt-1.5 overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.14)] ring-1 ring-black/5">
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
                                    ? 'bg-black font-semibold text-white'
                                    : 'text-black hover:bg-[#F3F4F6]'
                                }`}
                              >
                                <span>{v.label}</span>
                                <span
                                  className={`text-sm tabular-nums ${
                                    isSelected
                                      ? 'text-white/80'
                                      : 'text-neutral-600'
                                  }`}
                                >
                                  {formatInr(v.price)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-5 border-b border-black/10 pb-6">
                    <div>
                      <p className="text-sm text-neutral-500">Battery</p>
                      <p className="mt-1 text-lg font-medium text-black">
                        {activeVariant.batteryType ?? 'Standard'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500">Voltage</p>
                      <p className="mt-1 text-lg font-medium text-black">
                        {activeVariant.voltage ?? '—'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-sm text-neutral-500">MRP</p>
                    <p className="mt-1 text-[44px] sm:text-[52px] font-semibold tracking-[-0.025em] tabular-nums leading-none text-black">
                      {formatInr(activeVariant.price)}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3.5">
                  <button
                    type="button"
                    onClick={() => setQuoteOpen(true)}
                    className="flex w-full cursor-pointer items-center justify-center rounded-full bg-black px-6 py-4 text-base font-medium text-white transition hover:bg-neutral-800"
                  >
                    Request quote
                  </button>

                  <div className="flex justify-center">
                    <Link
                      href="/findozo"
                      className="inline-flex items-center gap-1.5 text-[15px] font-medium text-black underline-offset-4 hover:underline"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Find Ozotec</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </section>

      {/* 3. STARTING POINTS — UNIFORM WHITE 2x2 CARDS, NO OUTLINE */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pb-28">
        <h2 className="text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-black">
          Meet your starting points.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2">
          {models.map((model, idx) => {
            const isSelected = model.id === activeModel.id;
            const startPrice = getStartingPrice(model);

            return (
              <AnimatedContent
                key={model.id}
                distance={35}
                direction="vertical"
                duration={0.65}
                delay={idx * 0.06}
              >
                <div
                  role="button"
                  tabIndex={0}
                  data-model={model.id}
                  aria-label={`${model.name}, starts at ${formatInr(startPrice)}`}
                  onClick={() => handleSelectModel(model, true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectModel(model, true);
                    }
                  }}
                  className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] bg-white p-7 sm:p-9 text-black transition-all duration-300 ease-out hover:-translate-y-1 ${
                    isSelected
                      ? 'shadow-[0_18px_42px_-16px_rgba(0,0,0,0.18)]'
                      : 'shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_18px_42px_-20px_rgba(0,0,0,0.16)]'
                  }`}
                >
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold tabular-nums text-neutral-400">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="rounded-full bg-[#F3F4F6] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
                        {model.badge}
                      </span>
                    </div>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F4F6] text-black transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-black group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative my-7 flex h-56 sm:h-64 items-center justify-center overflow-hidden rounded-2xl bg-[#F3F4F6]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none px-6 text-center text-[28px] sm:text-[38px] font-bold tracking-[-0.04em] uppercase leading-tight text-black/[0.05] transition-transform duration-500 group-hover:scale-105"
                    >
                      {model.shortName}
                    </span>

                    {model.imageUrl && (
                      <img
                        src={model.imageUrl}
                        alt={model.name}
                        className="absolute inset-0 m-auto max-h-48 sm:max-h-56 w-auto object-contain drop-shadow-[0_16px_26px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div>
                      <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.02em] leading-tight">
                        {model.name}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-neutral-400">
                        {model.defaultBatteryLabel}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                        Starts
                      </span>
                      <span className="mt-0.5 block text-[26px] sm:text-[30px] font-semibold tracking-[-0.025em] tabular-nums leading-none">
                        {formatInr(startPrice)}
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </section>

      {/* 4. NEXT STEPS */}
      <section className="w-full bg-neutral-200/80 py-18 sm:py-22">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-[46px] font-medium tracking-[-0.025em] text-black">
            Next steps.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                title: 'Configuration',
                body: 'Selected model and battery variant.',
              },
              {
                title: 'On-road quote',
                body: 'Registration, insurance, and local charges.',
              },
              {
                title: 'Ownership',
                body: 'Warranty, charger, and finance options.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-black/15 pt-6">
                <h3 className="text-lg font-semibold text-black">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] text-neutral-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LINKS & FOOTER */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-18 pb-22 sm:pt-22 sm:pb-26">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            href="/compare"
            className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <Calculator className="h-6 w-6 shrink-0 text-black" />
            <h3 className="text-lg font-semibold text-black">Running costs</h3>
          </Link>

          <Link
            href="/faqs"
            className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <HelpCircle className="h-6 w-6 shrink-0 text-black" />
            <h3 className="text-lg font-semibold text-black">FAQs</h3>
          </Link>

          <Link
            href="/support"
            className="flex items-center gap-4 rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <Headphones className="h-6 w-6 shrink-0 text-black" />
            <h3 className="text-lg font-semibold text-black">Support</h3>
          </Link>
        </div>

        <footer className="mt-14 flex items-center gap-2.5 border-t border-black/10 pt-6 text-sm text-neutral-600">
          <FileText className="h-4 w-4 shrink-0 text-black" />
          <p>Ozotec official pricing catalogue · 14 December 2026</p>
        </footer>
      </section>

      <QuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        selectedConfig={selectedConfigLabel}
      />
    </div>
  );
}