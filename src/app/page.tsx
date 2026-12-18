'use client';

import OwnershipConfidence from './_components/OwnershipConfidence';
import TestRideBanner from './_components/TestRideBanner';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Zap,
  ArrowUpRight,
  Sparkles,
  ChevronUp,
  ChevronDown,
  Gauge,
  Wallet,
  PlugZap,
  Leaf,
  SlidersHorizontal,
  Info,
  Fuel,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/shell/ui/button';

const MODELS = [
  {
    id: 'bheem',
    name: 'Bheem',
    subtitle: 'All-Terrain Moped',
    slug: 'bheem',
    description:
      'From the morning commute to the next big opportunity. Find an Ozotec that moves with your life.',
    pngLabel: 'Bheem • Transparent PNG Cutout',
  },
  {
    id: 'flio-pro',
    name: 'Flio Pro',
    subtitle: 'Performance Scooter',
    slug: 'flio-pro',
    description:
      'Built for brisk urban commutes with upgraded torque, dual disc brakes, and connected ride modes.',
    pngLabel: 'Flio Pro • Transparent PNG Cutout',
  },
  {
    id: 'flio-neo',
    name: 'Flio Neo',
    subtitle: 'Everyday Scooter',
    slug: 'flio-neo',
    description:
      'Lightweight, approachable electric scooter blending classic proportions with silent city agility.',
    pngLabel: 'Flio Neo • Transparent PNG Cutout',
  },
  {
    id: 'flio-max',
    name: 'Flio Max',
    subtitle: 'Long-Range Scooter',
    slug: 'flio-max',
    description:
      'Extended battery capacity and plush ergonomics engineered for longer daily routes without range anxiety.',
    pngLabel: 'Flio Max • Transparent PNG Cutout',
  },
  {
    id: 'bheem-2',
    name: 'Bheem 2',
    subtitle: 'Utility Moped',
    slug: 'bheem-2',
    description:
      'Purpose-built multi-utility electric moped with modular cargo deck and rugged tubular frame.',
    pngLabel: 'Bheem 2 • Transparent PNG Cutout',
  },
];

type VehicleCategory = 'all' | 'everyday' | 'utility';

interface ShowcaseVehicle {
  id: string;
  name: string;
  slug: string;
  category: 'everyday' | 'utility';
  badge: string;
  watermark: string;
  tagline: string;
  idcRange: string;
  topSpeed: string;
  swatches: { name: string; hex: string }[];
}

const SHOWCASE_VEHICLES: ShowcaseVehicle[] = [
  {
    id: 'flio-max',
    name: 'Flio Max',
    slug: 'flio-max',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    watermark: 'FLIO',
    tagline: 'More room for everyday life.',
    idcRange: '50–300 km',
    topSpeed: 'Up to 55 km/h',
    swatches: [
      { name: 'Pearl White', hex: '#E6E7E4' },
      { name: 'Forest Green', hex: '#1F4532' },
    ],
  },
  {
    id: 'flio-pro',
    name: 'Flio Pro',
    slug: 'flio-pro',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    watermark: 'FLIO',
    tagline: 'Your everyday, electrified.',
    idcRange: '50–300 km',
    topSpeed: '25 / 55 km/h',
    swatches: [
      { name: 'Arctic White', hex: '#E8E9E6' },
      { name: 'Slate Grey', hex: '#6E7175' },
    ],
  },
  {
    id: 'flio-neo',
    name: 'Flio Neo',
    slug: 'flio-neo',
    category: 'everyday',
    badge: 'EVERYDAY ELECTRIC',
    watermark: 'FLIO',
    tagline: 'A fresh take on the familiar.',
    idcRange: 'Confirm with dealer',
    topSpeed: 'Confirm with dealer',
    swatches: [
      { name: 'Graphite Grey', hex: '#696A6E' },
      { name: 'Mist Silver', hex: '#D4D7D3' },
    ],
  },
  {
    id: 'bheem',
    name: 'Bheem',
    slug: 'bheem',
    category: 'utility',
    badge: 'UTILITY ELECTRIC',
    watermark: 'BHEEM',
    tagline: 'Built to carry your daily hustle.',
    idcRange: '100–510 km',
    topSpeed: 'Up to 65 km/h',
    swatches: [
      { name: 'Sage Olive', hex: '#5A6B5C' },
      { name: 'Industrial Yellow', hex: '#D9A72E' },
    ],
  },
  {
    id: 'bheem-2',
    name: 'Bheem 2',
    slug: 'bheem-2',
    category: 'utility',
    badge: 'UTILITY ELECTRIC',
    watermark: 'BHEEM',
    tagline: 'Heavy-duty utility, zero emissions.',
    idcRange: 'Confirm with dealer',
    topSpeed: 'Confirm with dealer',
    swatches: [
      { name: 'Matte Charcoal', hex: '#3B3E3C' },
      { name: 'Cloud White', hex: '#E6E7E4' },
    ],
  },
];

const ELECTRIC_PILLARS = [
  {
    number: '01',
    shortLabel: 'SAVINGS',
    eyebrow: 'RUNNING COST ADVANTAGE',
    titleTop: 'Let your savings',
    titleAccent: 'go further.',
    description:
      'Make the running-cost comparison your own, with your daily distance and local energy rates.',
    tags: ['LOW COST PER KM', 'MINIMAL MAINTENANCE', 'SMART SAVINGS'],
    Icon: Wallet,
  },
  {
    number: '02',
    shortLabel: 'CHARGING',
    eyebrow: 'FLEXIBLE POWER',
    titleTop: 'Charge around',
    titleAccent: 'your day.',
    description:
      'Explore battery and charging options that fit your parking space and everyday routine.',
    tags: ['HOME PLUG-IN', 'REMOVABLE OPTIONS', 'OVERNIGHT READY'],
    Icon: PlugZap,
  },
  {
    number: '03',
    shortLabel: 'CLEAN RIDE',
    eyebrow: 'THOUGHTFUL MOBILITY',
    titleTop: 'A different way',
    titleAccent: 'to move.',
    description:
      'Electric riding means no tailpipe exhaust. A thoughtful step towards how we move tomorrow.',
    tags: ['ZERO TAILPIPE EXHAUST', 'WHISPER QUIET', 'FUTURE READY'],
    Icon: Leaf,
  },
];

const DEFAULT_ASSUMPTIONS = {
  ridingDays: 26,
  petrolPrice: 100,
  petrolMileage: 45,
  electricityTariff: 8,
  evConsumption: 4,
};

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  // Showcase section states (defaults to 'all' so both Scooters & Utilities rows show on mobile)
  const [selectedCategory, setSelectedCategory] =
    useState<VehicleCategory>('all');
  const [activeSwatches, setActiveSwatches] = useState<Record<string, number>>(
    {}
  );
  const [compareList, setCompareList] = useState<string[]>([]);

  // Scroll-story section states
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const [storyProgress, setStoryProgress] = useState(0);

  // Savings calculator states
  const [dailyKm, setDailyKm] = useState(15);
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [ridingDays, setRidingDays] = useState(DEFAULT_ASSUMPTIONS.ridingDays);
  const [petrolPrice, setPetrolPrice] = useState(
    DEFAULT_ASSUMPTIONS.petrolPrice
  );
  const [petrolMileage, setPetrolMileage] = useState(
    DEFAULT_ASSUMPTIONS.petrolMileage
  );
  const [electricityTariff, setElectricityTariff] = useState(
    DEFAULT_ASSUMPTIONS.electricityTariff
  );
  const [evConsumption, setEvConsumption] = useState(
    DEFAULT_ASSUMPTIONS.evConsumption
  );

  const total = MODELS.length;
  const active = MODELS[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  // Auto-advance hero every 6 seconds; resets whenever changed manually
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, total]);

  // Lightweight GPU-only pop-up + slide entrance for hero PNG & progress bar
  useEffect(() => {
    setVisible(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  // Smooth continuous scroll progress listener for the 3-step electric story
  useEffect(() => {
    let ticking = false;

    const updateProgressFromScroll = () => {
      const container = storyContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const scrolled = -rect.top;
      const clamped = Math.max(0, Math.min(1, scrolled / scrollableDistance));
      setStoryProgress(clamped);
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProgressFromScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    updateProgressFromScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const activePillar = Math.min(
    ELECTRIC_PILLARS.length - 1,
    Math.floor(storyProgress * ELECTRIC_PILLARS.length)
  );

  const scrollToPillar = (index: number) => {
    const container = storyContainerRef.current;
    if (!container) return;

    const containerTop =
      container.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = container.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;

    const targetRatio = (index + 0.18) / ELECTRIC_PILLARS.length;
    window.scrollTo({
      top: containerTop + scrollableDistance * targetRatio,
      behavior: 'smooth',
    });
  };

  const resetAssumptions = () => {
    setRidingDays(DEFAULT_ASSUMPTIONS.ridingDays);
    setPetrolPrice(DEFAULT_ASSUMPTIONS.petrolPrice);
    setPetrolMileage(DEFAULT_ASSUMPTIONS.petrolMileage);
    setElectricityTariff(DEFAULT_ASSUMPTIONS.electricityTariff);
    setEvConsumption(DEFAULT_ASSUMPTIONS.evConsumption);
  };

  // Savings math
  const safeDays = Math.max(1, Math.min(31, ridingDays || 1));
  const safeMileage = Math.max(1, petrolMileage || 1);
  const monthlyKm = dailyKm * safeDays;
  const petrolCostPerKm = petrolPrice / safeMileage;
  const electricCostPerKm = (evConsumption / 100) * electricityTariff;
  const monthlyPetrolCost = monthlyKm * petrolCostPerKm;
  const monthlyElectricCost = monthlyKm * electricCostPerKm;
  const monthlySavings = Math.max(0, monthlyPetrolCost - monthlyElectricCost);
  const yearlySavings = Math.round(monthlySavings * 12);

  const maxMonthlyCost = Math.max(monthlyPetrolCost, monthlyElectricCost, 1);
  const petrolBarPct = Math.min(
    100,
    Math.round((monthlyPetrolCost / maxMonthlyCost) * 100)
  );
  const electricBarPct = Math.max(
    4,
    Math.min(100, Math.round((monthlyElectricCost / maxMonthlyCost) * 100))
  );
  const sliderFillPct = ((dailyKm - 10) / (150 - 10)) * 100;

  const scooterVehicles = SHOWCASE_VEHICLES.filter(
    (v) => v.category === 'everyday'
  );
  const utilityVehicles = SHOWCASE_VEHICLES.filter(
    (v) => v.category === 'utility'
  );

  const filteredVehicles =
    selectedCategory === 'all'
      ? SHOWCASE_VEHICLES
      : SHOWCASE_VEHICLES.filter((v) => v.category === selectedCategory);

  const toggleCompare = (slug: string) => {
    setCompareList((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const renderShowcaseCard = (vehicle: ShowcaseVehicle) => {
    const selectedSwatchIdx = activeSwatches[vehicle.id] ?? 0;
    const currentSwatch = vehicle.swatches[selectedSwatchIdx];
    const isCompared = compareList.includes(vehicle.slug);

    return (
      <article
        key={vehicle.id}
        className="group shrink-0 w-[72vw] max-w-[275px] snap-start md:w-auto md:max-w-none rounded-[24px] border border-[#E4EAE1] bg-white overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-md"
      >
        {/* Top Soft Sage Image Stage with Watermark & PNG Placeholder */}
        <div className="relative h-52 sm:h-64 md:h-72 bg-[#F3F5F1] p-4 sm:p-5 flex flex-col justify-between overflow-hidden">
          {/* Category Pill Badge */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full border border-[#1F4532]/20 bg-white/75 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.08em] text-[#1F4532]">
              {vehicle.badge}
            </span>
          </div>

          {/* Subtle Giant Background Watermark */}
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-x-0 bottom-2 text-center text-[56px] sm:text-[76px] font-bold tracking-wider text-[#1F4532]/[0.07] leading-none"
          >
            {vehicle.watermark}
          </span>

          {/* Clean PNG Cutout Placeholder */}
          <div className="relative z-10 my-auto mx-auto w-40 sm:w-56 h-32 sm:h-44 rounded-2xl border-2 border-dashed border-[#1F4532]/25 bg-white/60 flex flex-col items-center justify-center text-center px-3 transition-transform duration-300 group-hover:scale-[1.03]">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#1F4532]/75">
              {vehicle.name} PNG
            </span>
            {currentSwatch && (
              <span className="mt-1 text-[11px] text-neutral-500">
                {currentSwatch.name}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Card Details */}
        <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
          <div>
            {/* Name & Swatch Selector */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg sm:text-[22px] font-medium tracking-tight text-neutral-950 truncate">
                {vehicle.name}
              </h3>

              <div className="flex items-center gap-1 shrink-0">
                {vehicle.swatches.map((swatch, sIdx) => {
                  const isSwatchActive = selectedSwatchIdx === sIdx;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() =>
                        setActiveSwatches((prev) => ({
                          ...prev,
                          [vehicle.id]: sIdx,
                        }))
                      }
                      aria-label={`${vehicle.name} in ${swatch.name}`}
                      title={swatch.name}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isSwatchActive
                          ? 'ring-1 ring-neutral-400 ring-offset-1'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tagline */}
            <p className="mt-1 text-xs sm:text-[13px] text-neutral-500">
              {vehicle.tagline}
            </p>

            {/* Specs Row: IDC Range & Top Speed */}
            <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-neutral-500">
                  <Zap className="w-3 h-3 text-neutral-400 shrink-0" />
                  <span>IDC range*</span>
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-neutral-950">
                  {vehicle.idcRange}
                </p>
              </div>

              <div>
                <p className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] text-neutral-500">
                  <Gauge className="w-3 h-3 text-neutral-400 shrink-0" />
                  <span>Top speed*</span>
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-neutral-950">
                  {vehicle.topSpeed}
                </p>
              </div>
            </div>
          </div>

          {/* Divider, Pricing Link & Bottom Actions */}
          <div className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-[#ECEFEA]">
            <Link
              href={`/pricing?model=${vehicle.slug}`}
              className="inline-block text-[11px] sm:text-xs font-medium text-neutral-700 underline underline-offset-4 decoration-neutral-400 hover:text-[#1F4532] hover:decoration-[#1F4532] transition-colors"
            >
              View pricing &amp; configurations
            </Link>

            <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <Button
                variant="default"
                className="h-9 sm:h-10 w-full sm:w-auto px-4 sm:px-5 rounded-full text-xs font-medium justify-center"
                render={<Link href={`/vehicles/${vehicle.slug}`} />}
              >
                Explore {vehicle.name}
              </Button>

              <label className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs text-neutral-600 hover:text-neutral-950 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isCompared}
                  onChange={() => toggleCompare(vehicle.slug)}
                  className="w-3.5 h-3.5 rounded border-neutral-300 accent-[#1F4532] cursor-pointer"
                />
                <span>Compare</span>
              </label>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full bg-white text-neutral-950">
      {/* =====================================================================
          SECTION 1: HERO STAGE
         ===================================================================== */}
      <section className="relative w-full overflow-x-clip">
        <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-12 sm:pb-20">
          {/* TOP ROW ON PURE WHITE CANVAS */}
          <div className="relative z-30 flex items-end justify-between gap-4">
            <h1 className="text-3xl sm:text-5xl lg:text-[66px] font-medium tracking-tight text-neutral-950 leading-[1.06]">
              <span className="inline-flex items-center gap-3 sm:gap-4">
                <span>Your everyday</span>
                <span className="hidden sm:inline-flex items-center gap-1.5 align-middle">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#DCE6D8] inline-flex items-center justify-center text-[#1F4532]"
                  >
                    <Sparkles className="w-4 h-4 lg:w-5 lg:h-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#1F4532] inline-flex items-center justify-center text-[#D6E2D3]"
                  >
                    <Zap className="w-4 h-4 lg:w-5 lg:h-5 fill-current" />
                  </span>
                </span>
              </span>
              <span className="block mt-0.5 sm:mt-1">electric Moped</span>
            </h1>
          </div>

          {/* =========================================================
              MOBILE VIEW (< lg): Simple, Clean, Centered
             ========================================================= */}
          <div className="lg:hidden mt-6">
            <div className="bg-[#ECF1EA] rounded-3xl p-5 sm:p-8 flex flex-col items-center text-center">
              <div
                key={`mob-${active.id}`}
                className={`w-full max-w-sm h-72 sm:h-80 rounded-2xl border-2 border-dashed border-[#1F4532]/30 bg-white/55 transition-[transform,opacity] duration-700 ease-out ${
                  visible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-4 scale-95'
                }`}
              />

              <div className="mt-5 w-full max-w-sm grid grid-cols-2 gap-3">
                <Button
                  variant="default"
                  className="w-full h-11 justify-center"
                  render={<Link href={`/vehicles/${active.slug}`} />}
                >
                  Explore
                </Button>
                <Button
                  variant="secondary"
                  className="w-full h-11 justify-center bg-white/80"
                  render={<Link href="/test-ride" />}
                >
                  Book Test Ride
                </Button>
              </div>

              {/* Smooth Crossfading Mobile Copy */}
              <div className="mt-5 max-w-md grid grid-cols-1">
                {MODELS.map((model, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <div
                      key={model.id}
                      aria-hidden={!isCurrent}
                      className={`col-start-1 row-start-1 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isCurrent
                          ? 'opacity-100 translate-y-0 delay-75'
                          : 'opacity-0 translate-y-2 pointer-events-none select-none'
                      }`}
                    >
                      <h2 className="text-2xl sm:text-3xl font-medium text-neutral-950">
                        {model.name}
                      </h2>
                      <p className="text-xs font-medium text-[#1F4532]/80 mt-0.5">
                        {model.subtitle}
                      </p>
                      <p className="mt-2.5 text-xs sm:text-sm text-neutral-700 leading-relaxed">
                        {model.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto pb-1">
              {MODELS.map((model, idx) => (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#1F4532] text-white'
                      : 'bg-[#EEF3EC] text-neutral-700 hover:bg-[#DCE6D8]'
                  }`}
                >
                  {model.name}
                </button>
              ))}
            </div>
          </div>

          {/* =========================================================
              DESKTOP VIEW (lg+): Full-Span Sculpted Stage
             ========================================================= */}
          <div className="hidden lg:block relative mt-14">
            {/* SOFT SAGE BACKDROP SHAPE (#ECF1EA) */}
            <div className="relative w-full min-h-[650px] xl:min-h-[700px] bg-[#ECF1EA] rounded-[36px] rounded-tr-none">
              {/* Top-Right Raised Step + Smooth Inner Concave Fillet */}
              <div
                aria-hidden="true"
                className="absolute -top-12 right-0 w-72 xl:w-80 h-12 bg-[#ECF1EA] rounded-tl-[32px] rounded-tr-[36px]"
              />
              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 32px at 0 0, transparent 31.5px, #ECF1EA 32px)',
                }}
                className="pointer-events-none absolute -top-8 right-72 xl:right-80 w-8 h-8"
              />

              {/* ACTION BUTTONS ON SAGE BACKGROUND */}
              <div className="absolute left-7 xl:left-8 bottom-[268px] xl:bottom-[288px] z-30 w-[302px] xl:w-[333px] grid grid-cols-2 gap-3">
                <Button
                  variant="default"
                  className="w-full h-11 justify-center group"
                  render={<Link href={`/vehicles/${active.slug}`} />}
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>

                <Button
                  variant="secondary"
                  className="w-full h-11 justify-center bg-white/90 hover:bg-[#1F4532]"
                  render={<Link href="/test-ride" />}
                >
                  Book Test Ride
                </Button>
              </div>

              {/* BOTTOM-LEFT WHITE CUTOUT POCKET */}
              <div className="absolute bottom-0 left-0 z-30 w-[330px] xl:w-[365px] h-[240px] xl:h-[260px] bg-white rounded-tr-[36px] pt-8 pr-8 flex flex-col justify-start">
                <div className="grid grid-cols-1">
                  {MODELS.map((model, idx) => {
                    const isCurrent = idx === activeIndex;
                    return (
                      <div
                        key={model.id}
                        aria-hidden={!isCurrent}
                        className={`col-start-1 row-start-1 ${
                          isCurrent ? '' : 'pointer-events-none select-none'
                        }`}
                      >
                        <div
                          className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 delay-75'
                              : 'opacity-0 -translate-y-2'
                          }`}
                        >
                          <h2 className="text-4xl font-normal tracking-tight text-neutral-950">
                            {model.name}
                          </h2>
                          <p className="text-xs font-medium text-neutral-400 mt-1">
                            {model.subtitle}
                          </p>
                        </div>

                        <p
                          className={`mt-4 text-[13px] text-neutral-600 leading-relaxed transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 delay-150'
                              : 'opacity-0 translate-y-2'
                          }`}
                        >
                          {model.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Smooth Concave Fillet Above Top-Left of White Pocket */}
              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 36px at 36px 0, transparent 35.5px, #ffffff 36px)',
                }}
                className="pointer-events-none absolute left-0 bottom-[240px] xl:bottom-[260px] z-30 w-9 h-9"
              />

              {/* Smooth Concave Fillet Right of Bottom-Right of White Pocket */}
              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 36px at 36px 0, transparent 35.5px, #ffffff 36px)',
                }}
                className="pointer-events-none absolute bottom-0 left-[330px] xl:left-[365px] z-30 w-9 h-9"
              />

              {/* BOTTOM-RIGHT: Synced 3-Box Vertical Switcher */}
              <div className="absolute bottom-7 right-7 z-30 flex flex-col items-end gap-2">
                <button
                  type="button"
                  onClick={() => setActiveIndex(prevIndex)}
                  aria-label={`Previous: ${MODELS[prevIndex].name}`}
                  className="w-[235px] h-9 bg-white/60 hover:bg-white border border-[#DCE6D8] rounded-2xl px-4 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <span className="grid grid-cols-1 min-w-0 flex-1 pr-2">
                    {MODELS.map((model, idx) => {
                      const isPrev = idx === prevIndex;
                      return (
                        <span
                          key={model.id}
                          aria-hidden={!isPrev}
                          className={`col-start-1 row-start-1 text-xs font-medium text-[#1F4532]/75 truncate transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isPrev
                              ? 'opacity-100 translate-y-0 delay-50'
                              : 'opacity-0 translate-y-1.5 pointer-events-none'
                          }`}
                        >
                          {model.name}
                        </span>
                      );
                    })}
                  </span>
                  <ChevronUp className="w-3.5 h-3.5 text-[#1F4532]/70 shrink-0" />
                </button>

                <div className="w-[235px] bg-white border border-[#DCE6D8] rounded-2xl p-3 shadow-sm flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-13 h-11 rounded-xl bg-[#EEF3EC] border border-[#DCE6D8] flex items-center justify-center shrink-0">
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[#1F4532]">
                        PNG
                      </span>
                    </div>
                    <div className="grid grid-cols-1 min-w-0 flex-1">
                      {MODELS.map((model, idx) => {
                        const isCurrent = idx === activeIndex;
                        return (
                          <div
                            key={model.id}
                            aria-hidden={!isCurrent}
                            className={`col-start-1 row-start-1 min-w-0 transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isCurrent
                                ? 'opacity-100 translate-y-0 delay-75'
                                : 'opacity-0 translate-y-1.5 pointer-events-none select-none'
                            }`}
                          >
                            <p className="text-sm font-semibold text-neutral-950 truncate">
                              {model.name}
                            </p>
                            <p className="text-[11px] text-neutral-500 truncate">
                              {model.subtitle}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="w-1 h-7 rounded-full bg-[#DCE6D8] overflow-hidden shrink-0">
                    <span
                      key={`bar-${active.id}`}
                      className={`block w-full h-full bg-[#1F4532] origin-top transition-transform duration-[6000ms] ease-linear ${
                        visible ? 'scale-y-100' : 'scale-y-0'
                      }`}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(nextIndex)}
                  aria-label={`Next: ${MODELS[nextIndex].name}`}
                  className="w-[235px] h-9 bg-white/60 hover:bg-white border border-[#DCE6D8] rounded-2xl px-4 flex items-center justify-between text-left transition-colors cursor-pointer"
                >
                  <span className="grid grid-cols-1 min-w-0 flex-1 pr-2">
                    {MODELS.map((model, idx) => {
                      const isNext = idx === nextIndex;
                      return (
                        <span
                          key={model.id}
                          aria-hidden={!isNext}
                          className={`col-start-1 row-start-1 text-xs font-medium text-[#1F4532]/75 truncate transition-[opacity,transform] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isNext
                              ? 'opacity-100 translate-y-0 delay-50'
                              : 'opacity-0 translate-y-1.5 pointer-events-none'
                          }`}
                        >
                          {model.name}
                        </span>
                      );
                    })}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#1F4532]/70 shrink-0" />
                </button>
              </div>
            </div>

            {/* FULL-SPAN POP-OUT & SLIDING PNG LAYER */}
            <div
              key={`png-${active.id}`}
              className={`absolute left-[365px] xl:left-[400px] right-[275px] xl:right-[285px] -top-28 bottom-8 z-20 pointer-events-none flex items-center justify-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                visible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              <div className="w-full h-full rounded-3xl border-2 border-dashed border-[#1F4532]/30 bg-white/55" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: MEET YOUR EVERYDAY COMPANION (Vehicle Lineup Cards)
         ===================================================================== */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24">
        {/* Header & Category Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F4532]/80">
              MEET YOUR EVERYDAY COMPANION
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-neutral-950 leading-[1.12]">
              A ride for your kind of life.
            </h2>
          </div>

          {/* Filter Pill Bar */}
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="self-start md:self-auto inline-flex items-center gap-1 rounded-full bg-[#F4F6F2] border border-[#E3E9E0] p-1"
          >
            {(
              [
                { key: 'all', label: 'All vehicles' },
                { key: 'everyday', label: 'Everyday' },
                { key: 'utility', label: 'Utility' },
              ] as const
            ).map((tab) => {
              const isSelected = selectedCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(tab.key)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1F4532] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile (< md): Slim swipeable rows — Scooters first, Utilities second */}
        <div className="mt-8 space-y-8 md:hidden">
          {selectedCategory === 'all' ? (
            <>
              <div className="space-y-3">
                <h3 className="text-base font-semibold tracking-tight text-neutral-950">
                  Scooters
                </h3>
                <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {scooterVehicles.map(renderShowcaseCard)}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-base font-semibold tracking-tight text-neutral-950">
                  Utilities
                </h3>
                <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {utilityVehicles.map(renderShowcaseCard)}
                </div>
              </div>
            </>
          ) : (
            <div className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {filteredVehicles.map(renderShowcaseCard)}
            </div>
          )}
        </div>

        {/* Desktop (md+): Original 2/3-column grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {filteredVehicles.map(renderShowcaseCard)}
        </div>

        {/* Bottom Footnote & View All Link */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <p className="text-neutral-500">
            *Brochure figures. Specifications depend on the battery and variant.
            Actual range varies.
          </p>

          <div className="flex items-center gap-5 self-start sm:self-auto">
            {compareList.length >= 2 && (
              <Link
                href={`/compare?models=${compareList.join(',')}`}
                className="font-semibold text-[#1F4532] underline underline-offset-4"
              >
                Compare selected ({compareList.length})
              </Link>
            )}

            <Link
              href="/vehicles"
              className="font-medium text-neutral-950 underline underline-offset-4 decoration-neutral-400 hover:text-[#1F4532] hover:decoration-[#1F4532] transition-colors"
            >
              View all 5 vehicles
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: LESS FUEL. MORE LIFE. (Silky Smooth Fourleaf Dark Stage)
         ===================================================================== */}
      <section
        aria-labelledby="electric-story-heading"
        className="w-full px-2 sm:px-4 lg:px-6"
      >
        <div className="w-full bg-[#0D1310] text-white rounded-[28px] sm:rounded-[36px] border border-[#1E2B24] relative">
          {/* Subtle Ambient Radial Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] sm:rounded-[36px]"
          >
            <div
              className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl transition-transform duration-1000 ease-out"
              style={{
                background:
                  'radial-gradient(circle, rgba(82,183,136,0.35) 0%, rgba(13,19,16,0) 70%)',
                transform: `translateY(${(activePillar - 1) * 45}px)`,
              }}
            />
          </div>

          {/* MOBILE / TABLET (< lg): Clean Stacked Dark 1-2-3 Cards */}
          <div className="lg:hidden relative z-10 px-5 sm:px-8 py-16">
            <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#6E947D]">
              EVERYDAY IS FULL OF POSSIBILITY
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-medium tracking-tight text-white leading-[1.08]">
              Less fuel.
              <span className="block">More life.</span>
            </h2>
            <p className="mt-4 text-sm text-[#9FAEA5] leading-relaxed max-w-md">
              There&apos;s more to switching electric than a different way to
              ride. It&apos;s a little more room for what matters.
            </p>
            <div className="mt-6">
              <Button
                variant="secondary"
                className="h-11 px-6 rounded-full bg-transparent border border-white/25 text-white hover:bg-white hover:text-[#0D1310]"
                render={<Link href="/why-electric" />}
              >
                Get to know electric
              </Button>
            </div>

            <div className="mt-10 space-y-5">
              {ELECTRIC_PILLARS.map((pillar) => {
                const Icon = pillar.Icon;
                return (
                  <div
                    key={pillar.number}
                    className="rounded-3xl bg-[#131C17] border border-[#22322A] p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-light tracking-tight text-[#52B788]">
                        {pillar.number}
                      </span>
                      <span className="w-10 h-10 rounded-xl bg-[#19261F] border border-[#26382F] text-[#52B788] inline-flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-medium tracking-tight text-white">
                      {pillar.titleTop}{' '}
                      <span className="text-[#52B788] italic font-normal">
                        {pillar.titleAccent}
                      </span>
                    </h3>
                    <p className="mt-2.5 text-sm text-[#9FAEA5] leading-relaxed">
                      {pillar.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {pillar.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#0D1310] border border-[#24362C] text-[10px] font-mono tracking-wider text-[#8DA094]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DESKTOP (lg+): Sticky Left Anchor + Continuous Scroll-Linked 1-2-3 Stage */}
          <div
            ref={storyContainerRef}
            className="hidden lg:block relative h-[460vh] w-full"
          >
            <div className="sticky top-0 h-screen w-full px-8 xl:px-14 flex flex-col justify-between py-12">
              <div aria-hidden="true" className="h-4" />

              {/* Main 2-Column Content Row */}
              <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-12 items-center gap-8">
                {/* Far-Left Vertical 1-2-3 Stepper Rail with Continuous Fill */}
                <div className="col-span-1 flex flex-col items-start">
                  <div
                    role="tablist"
                    aria-label="Electric riding benefits"
                    className="flex flex-col items-center gap-2.5"
                  >
                    {ELECTRIC_PILLARS.map((pillar, idx) => {
                      const isCurrent = idx === activePillar;
                      const isPassed = idx < activePillar;
                      const connectorFill = Math.max(
                        0,
                        Math.min(
                          100,
                          (storyProgress * ELECTRIC_PILLARS.length - idx) * 100
                        )
                      );

                      return (
                        <div
                          key={pillar.number}
                          className="flex flex-col items-center"
                        >
                          <button
                            type="button"
                            role="tab"
                            aria-selected={isCurrent}
                            aria-label={`Step ${pillar.number}: ${pillar.titleTop} ${pillar.titleAccent}`}
                            onClick={() => scrollToPillar(idx)}
                            className="group flex items-center gap-2.5 py-1 cursor-pointer"
                          >
                            <span
                              className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isCurrent
                                  ? 'bg-[#52B788] ring-4 ring-[#52B788]/20 scale-115'
                                  : isPassed
                                    ? 'bg-[#52B788]/80'
                                    : 'bg-[#25362D] group-hover:bg-[#52B788]/60'
                              }`}
                            />
                            <span
                              className={`text-xs font-mono tracking-wider transition-colors duration-500 ${
                                isCurrent
                                  ? 'font-semibold text-[#52B788]'
                                  : isPassed
                                    ? 'text-[#8DA094]'
                                    : 'text-[#5C6E63] group-hover:text-white'
                              }`}
                            >
                              {pillar.number}
                            </span>
                          </button>

                          {idx < ELECTRIC_PILLARS.length - 1 && (
                            <div
                              aria-hidden="true"
                              className="w-px h-10 my-1 bg-[#1F2E26] overflow-hidden rounded-full"
                            >
                              <div
                                style={{ height: `${connectorFill}%` }}
                                className="w-full bg-[#52B788] transition-[height] duration-150 ease-out"
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Left Pinned Anchor Copy ("Less fuel. More life.") */}
                <div className="col-span-5 pr-8 border-r border-[#1F2E26]">
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#6E947D]">
                    EVERYDAY IS FULL OF POSSIBILITY
                  </p>
                  <h2
                    id="electric-story-heading"
                    className="mt-3 text-5xl xl:text-[56px] font-medium tracking-tight text-white leading-[1.06]"
                  >
                    Less fuel.
                    <span className="block">More life.</span>
                  </h2>
                  <p className="mt-5 text-[15px] text-[#9FAEA5] leading-relaxed max-w-sm">
                    There&apos;s more to switching electric than a different way
                    to ride. It&apos;s a little more room for what matters.
                  </p>
                  <div className="mt-8">
                    <Button
                      variant="secondary"
                      className="h-11 px-6 rounded-full bg-transparent border border-white/25 text-white hover:bg-white hover:text-[#0D1310] hover:border-white transition-colors duration-300"
                      render={<Link href="/why-electric" />}
                    >
                      <span>Get to know electric</span>
                      <span className="ml-2 w-1.5 h-1.5 rounded-full bg-[#52B788]" />
                    </Button>
                  </div>
                </div>

                {/* Right Scrolling Editorial Showcase (Staggered Blur + Slide) */}
                <div className="col-span-6 pl-4 xl:pl-10 grid grid-cols-1">
                  {ELECTRIC_PILLARS.map((pillar, idx) => {
                    const isCurrent = idx === activePillar;
                    const Icon = pillar.Icon;
                    const exitOffset =
                      idx < activePillar
                        ? '-translate-y-7 scale-[0.985]'
                        : 'translate-y-7 scale-[0.985]';

                    return (
                      <div
                        key={pillar.number}
                        aria-hidden={!isCurrent}
                        className={`col-start-1 row-start-1 ${
                          isCurrent ? '' : 'pointer-events-none select-none'
                        }`}
                      >
                        {/* Row 1: Oversized Counter + Icon Badge */}
                        <div
                          className={`flex items-baseline gap-4 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 scale-100 blur-0 delay-75'
                              : `opacity-0 ${exitOffset} blur-[3px]`
                          }`}
                        >
                          <span className="text-6xl xl:text-7xl font-light tracking-tight text-white leading-none">
                            {pillar.number}
                          </span>
                          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#6E947D]">
                            / 03 &bull; {pillar.eyebrow}
                          </span>
                          <span className="ml-auto w-11 h-11 rounded-2xl bg-[#141F19] border border-[#24362C] text-[#52B788] inline-flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </span>
                        </div>

                        {/* Row 2: Large Two-Line Headline */}
                        <h3
                          className={`mt-6 text-4xl xl:text-[48px] font-medium tracking-tight text-white leading-[1.1] transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 scale-100 blur-0 delay-150'
                              : `opacity-0 ${exitOffset} blur-[3px]`
                          }`}
                        >
                          {pillar.titleTop}
                          <span className="block text-[#52B788] italic font-normal">
                            {pillar.titleAccent}
                          </span>
                        </h3>

                        {/* Row 3: Supporting Paragraph */}
                        <p
                          className={`mt-5 text-[15px] text-[#9FAEA5] leading-relaxed max-w-lg transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 scale-100 blur-0 delay-200'
                              : `opacity-0 ${exitOffset} blur-[3px]`
                          }`}
                        >
                          {pillar.description}
                        </p>

                        {/* Row 4: Benefit Pill Tags */}
                        <div
                          className={`mt-6 flex flex-wrap items-center gap-2 transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isCurrent
                              ? 'opacity-100 translate-y-0 scale-100 blur-0 delay-300'
                              : `opacity-0 ${exitOffset} blur-[3px]`
                          }`}
                        >
                          {pillar.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3.5 py-1.5 rounded-full bg-[#131C17] border border-[#24362C] text-[10px] font-mono uppercase tracking-[0.1em] text-[#8DA094]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom 3-Segment Continuous Progress Bar */}
              <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-3 gap-6 pt-4">
                {ELECTRIC_PILLARS.map((pillar, idx) => {
                  const isCurrent = idx === activePillar;
                  const segmentFill = Math.max(
                    0,
                    Math.min(
                      100,
                      (storyProgress * ELECTRIC_PILLARS.length - idx) * 100
                    )
                  );

                  return (
                    <button
                      key={pillar.number}
                      type="button"
                      onClick={() => scrollToPillar(idx)}
                      className="group text-left cursor-pointer"
                    >
                      <div className="w-full h-[2px] bg-[#1F2E26] overflow-hidden rounded-full">
                        <div
                          style={{ width: `${segmentFill}%` }}
                          className="h-full bg-[#52B788] transition-[width] duration-150 ease-out"
                        />
                      </div>
                      <p
                        className={`mt-2.5 text-[11px] font-mono tracking-[0.12em] uppercase transition-colors duration-500 ${
                          isCurrent
                            ? 'font-semibold text-white'
                            : 'text-[#5C6E63] group-hover:text-[#9FAEA5]'
                        }`}
                      >
                        {pillar.number} {pillar.shortLabel}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: SMALL SWITCHES. REAL POSSIBILITIES. (Savings Calculator)
         ===================================================================== */}
      <section
        aria-labelledby="savings-calculator-heading"
        className="w-full bg-white pt-24 sm:pt-32 lg:pt-36 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-6xl mx-auto">
          {/* Section Header */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F4532]/80">
              GOOD FOR YOUR EVERYDAY BUDGET
            </p>
            <h2
              id="savings-calculator-heading"
              className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-neutral-950 leading-[1.12]"
            >
              Small switches. Real possibilities.
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-neutral-600">
              Your commute has a cost. See how the energy numbers compare.
            </p>
          </div>

          {/* Two-Column Interactive Calculator Card */}
          <div className="mt-10 sm:mt-12 rounded-[28px] border border-[#E2E8DF] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xs">
            {/* LEFT PANEL: Commute Slider & Assumptions */}
            <div className="lg:col-span-6 bg-[#F6F8F5] p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F4532]/80">
                  MAKE THE SWITCH
                </p>
                <h3 className="mt-2 text-2xl sm:text-[28px] font-medium tracking-tight text-neutral-950">
                  Your commute. Your savings.
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm">
                  See what your everyday riding could cost on electricity.
                </p>

                {/* Daily Distance Slider */}
                <div className="mt-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="daily-km-slider"
                      className="text-xs sm:text-sm font-medium text-neutral-800"
                    >
                      How far do you ride each day?
                    </label>
                    <div className="text-right">
                      <span className="text-3xl sm:text-4xl font-medium tracking-tight text-neutral-950">
                        {dailyKm}
                      </span>
                      <span className="ml-1 text-xs text-neutral-500">km</span>
                    </div>
                  </div>

                  <input
                    id="daily-km-slider"
                    type="range"
                    min={10}
                    max={150}
                    step={1}
                    value={dailyKm}
                    onChange={(e) => setDailyKm(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #193A2B 0%, #193A2B ${sliderFillPct}%, #DCE4D8 ${sliderFillPct}%, #DCE4D8 100%)`,
                    }}
                    className="mt-4 w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#193A2B]"
                  />

                  <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>10 km</span>
                    <span>80 km</span>
                    <span>150 km</span>
                  </div>

                  <p className="mt-5 text-xs text-neutral-600">
                    {monthlyKm.toLocaleString('en-IN')} km a month, riding{' '}
                    {safeDays} days.
                  </p>
                </div>

                {/* Collapsible Assumptions Drawer */}
                <div className="mt-6 pt-5 border-t border-[#E2E8DF]">
                  <button
                    type="button"
                    onClick={() => setShowAssumptions((prev) => !prev)}
                    aria-expanded={showAssumptions}
                    className="w-full flex items-center justify-between text-xs sm:text-[13px] font-medium text-neutral-900 hover:text-[#1F4532] transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-600" />
                      <span>Adjust your assumptions</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 transition-transform duration-200 ${
                        showAssumptions ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showAssumptions && (
                    <div className="mt-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {/* Riding days per month */}
                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700">
                            Riding days per month
                          </label>
                          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#DCE4D8] bg-white px-3 py-2">
                            <input
                              type="number"
                              min={1}
                              max={31}
                              value={ridingDays}
                              onChange={(e) =>
                                setRidingDays(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-400 shrink-0">
                              days
                            </span>
                          </div>
                          <span className="mt-1 block text-[10px] text-neutral-400">
                            1–31 days
                          </span>
                        </div>

                        {/* Petrol price */}
                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700">
                            Petrol price
                          </label>
                          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#DCE4D8] bg-white px-3 py-2">
                            <input
                              type="number"
                              min={1}
                              max={250}
                              value={petrolPrice}
                              onChange={(e) =>
                                setPetrolPrice(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-400 shrink-0">
                              ₹/L
                            </span>
                          </div>
                          <span className="mt-1 block text-[10px] text-neutral-400">
                            1–250 ₹/L
                          </span>
                        </div>

                        {/* Petrol vehicle mileage */}
                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700">
                            Petrol vehicle mileage
                          </label>
                          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#DCE4D8] bg-white px-3 py-2">
                            <input
                              type="number"
                              min={5}
                              max={120}
                              value={petrolMileage}
                              onChange={(e) =>
                                setPetrolMileage(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-400 shrink-0">
                              km/L
                            </span>
                          </div>
                          <span className="mt-1 block text-[10px] text-neutral-400">
                            5–120 km/L
                          </span>
                        </div>

                        {/* Electricity tariff */}
                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700">
                            Electricity tariff
                          </label>
                          <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#DCE4D8] bg-white px-3 py-2">
                            <input
                              type="number"
                              min={0}
                              max={50}
                              step="0.5"
                              value={electricityTariff}
                              onChange={(e) =>
                                setElectricityTariff(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-400 shrink-0">
                              ₹/kWh
                            </span>
                          </div>
                          <span className="mt-1 block text-[10px] text-neutral-400">
                            0–50 ₹/kWh
                          </span>
                        </div>
                      </div>

                      {/* EV energy from the wall */}
                      <div>
                        <label className="block text-[11px] font-medium text-neutral-700">
                          EV energy from the wall
                        </label>
                        <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#DCE4D8] bg-white px-3 py-2">
                          <input
                            type="number"
                            min={1}
                            max={20}
                            step="0.5"
                            value={evConsumption}
                            onChange={(e) =>
                              setEvConsumption(Number(e.target.value))
                            }
                            className="w-full text-xs font-medium text-neutral-950 bg-transparent focus:outline-none"
                          />
                          <span className="text-[11px] text-neutral-400 shrink-0">
                            kWh/100 km
                          </span>
                        </div>
                        <span className="mt-1 block text-[10px] text-neutral-500">
                          Include charging losses. Use the figure for your
                          vehicle and riding conditions.
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={resetAssumptions}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-600 underline underline-offset-4 hover:text-[#1F4532] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset assumptions</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Left Footer Disclaimer */}
              <div className="mt-6 pt-4 border-t border-[#E2E8DF] flex items-start gap-2 text-[11px] text-neutral-500 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                <p>
                  Illustrative energy costs, not a vehicle range claim. All
                  assumptions are editable. Maintenance, purchase price,
                  finance, insurance and incentives are excluded.
                </p>
              </div>
            </div>

            {/* RIGHT PANEL: Dark Forest Green Savings Breakdown */}
            <div className="lg:col-span-6 bg-[#173628] text-white p-6 sm:p-9 lg:p-10 flex flex-col justify-between">
              <div>
                {/* Pill Icon + Label */}
                <div className="inline-flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full border border-[#A6D37C]/40 bg-[#1F4532] text-[#A6D37C] inline-flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#B7C7BE]">
                    EVERYDAY ELECTRIC
                  </span>
                </div>

                <p className="mt-6 text-xs text-[#B7C7BE]">
                  Estimated energy savings per year
                </p>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-white leading-none">
                    ₹{yearlySavings.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs sm:text-sm text-[#B7C7BE]">
                    / year
                  </span>
                </div>

                <p className="mt-3 text-xs text-[#A6D37C]">
                  ₹{Math.round(monthlySavings).toLocaleString('en-IN')} more in
                  your pocket each month.
                </p>

                {/* Monthly Comparison Bars */}
                <div className="mt-9 space-y-5">
                  {/* Petrol Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-white/90">
                        <Fuel className="w-3.5 h-3.5 text-[#B7C7BE]" />
                        <span>Petrol vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹{Math.round(monthlyPetrolCost).toLocaleString('en-IN')}{' '}
                        <span className="font-normal text-[#B7C7BE]">/mo</span>
                      </span>
                    </div>
                    <div className="mt-2 w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        style={{ width: `${petrolBarPct}%` }}
                        className="h-full rounded-full bg-[#C4CEC8] transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Electric Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-white/90">
                        <Zap className="w-3.5 h-3.5 text-[#A6D37C]" />
                        <span>Electric vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹
                        {Math.round(monthlyElectricCost).toLocaleString('en-IN')}{' '}
                        <span className="font-normal text-[#B7C7BE]">/mo</span>
                      </span>
                    </div>
                    <div className="mt-2 w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        style={{ width: `${electricBarPct}%` }}
                        className="h-full rounded-full bg-[#A6D37C] transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Per-km Comparison & Footnote */}
              <div className="mt-9 pt-6 border-t border-white/15">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[11px] text-[#B7C7BE]">
                      Petrol energy cost
                    </p>
                    <p className="mt-1.5 text-2xl sm:text-[26px] font-medium text-white">
                      ₹{petrolCostPerKm.toFixed(2)}
                      <span className="ml-1 text-xs font-normal text-[#B7C7BE]">
                        /km
                      </span>
                    </p>
                  </div>

                  <div className="pl-4 border-l border-white/15">
                    <p className="text-[11px] text-[#B7C7BE]">
                      Electric energy cost
                    </p>
                    <p className="mt-1.5 text-2xl sm:text-[26px] font-medium text-white">
                      ₹{electricCostPerKm.toFixed(2)}
                      <span className="ml-1 text-xs font-normal text-[#B7C7BE]">
                        /km
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[11px] text-[#9FB3A8] leading-relaxed">
                  Based on your inputs. Actual costs depend on your tariff,
                  vehicle, load and riding conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OwnershipConfidence />
      <TestRideBanner />
    </div>
  );
}