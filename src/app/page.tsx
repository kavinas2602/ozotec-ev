'use client';

import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import Image from 'next/image';
import TestRideModal from '@/components/test-ride/TestRideModal';
import OwnershipConfidence from './_components/OwnershipConfidence';
import TestRideBanner from './_components/TestRideBanner';
import CompareDock from './_components/CompareDock';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';
import {
  Zap,
  ChevronDown,
  Gauge,
  Wallet,
  PlugZap,
  Leaf,
  SlidersHorizontal,
  Info,
  Fuel,
  RotateCcw,
  ArrowUpRight,
} from 'lucide-react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

interface OfficialVehicle {
  id: string;
  name: string;
  subtitle: string;
  slug: string;
  category: 'scooter' | 'moped';
  badge: string;
  tagline: string;
  description: string;
  idcRange: string;
  topSpeed: string;
  heroBg: string;
  image: string;
  swatches: { name: string; hex: string }[];
}

const OFFICIAL_VEHICLES: OfficialVehicle[] = [
  {
    id: 'flio-neo',
    name: 'Flio Neo',
    subtitle: 'Everyday Scooter',
    slug: 'flio-neo',
    category: 'scooter',
    badge: 'SCOOTER',
    tagline: 'A fresh take on the familiar.',
    description:
      'Lightweight, approachable electric scooter blending classic proportions with silent city agility.',
    idcRange: 'Confirm with dealer',
    topSpeed: 'Confirm with dealer',
    heroBg: '#DCE3EA',
    image: '/images/vehicles/hero/flio-neo.png',
    swatches: [
      { name: 'Graphite Grey', hex: '#696A6E' },
      { name: 'Mist Silver', hex: '#D4D7D3' },
    ],
  },
  {
    id: 'flio-pro',
    name: 'Flio Pro',
    subtitle: 'Performance Scooter',
    slug: 'flio-pro',
    category: 'scooter',
    badge: 'SCOOTER',
    tagline: 'Your everyday, electrified.',
    description:
      'Built for brisk urban commutes with upgraded torque, dual disc brakes, and connected ride modes.',
    idcRange: '50–300 km',
    topSpeed: '25 / 55 km/h',
    heroBg: '#DCDCDC',
    image: '/images/vehicles/flio-pro/shades/green.png',
    swatches: [
      { name: 'Arctic White', hex: '#E8E9E6' },
      { name: 'Slate Grey', hex: '#6E7175' },
    ],
  },
  {
    id: 'flio-max',
    name: 'Flio Max',
    subtitle: 'Long-Range Scooter',
    slug: 'flio-max',
    category: 'scooter',
    badge: 'SCOOTER',
    tagline: 'More room for everyday life.',
    description:
      'Extended battery capacity and plush ergonomics engineered for longer daily routes without range anxiety.',
    idcRange: '50–300 km',
    topSpeed: 'Up to 55 km/h',
    heroBg: '#E3E5E8',
    image: '/images/vehicles/flio-max/shades/white.png',
    swatches: [
      { name: 'Pearl White', hex: '#E6E7E4' },
      { name: 'Glossy Charcoal', hex: '#262626' },
    ],
  },
  {
    id: 'bheem-plus-shakthi',
    name: 'Bheem Plus Shakthi',
    subtitle: 'Heavy-Duty Utility Moped',
    slug: 'bheem-plus-shakthi',
    category: 'moped',
    badge: 'MOPED',
    tagline: 'Heavy-duty utility, zero emissions.',
    description:
      'Purpose-built multi-utility electric moped with modular cargo capacity and a rugged tubular frame.',
    idcRange: '100–510 km',
    topSpeed: 'Up to 65 km/h',
    heroBg: '#E1E1DC',
    image: '/images/vehicles/bheem-plus-shakthi/hero.png',
    swatches: [
      { name: 'Matte Charcoal', hex: '#27272A' },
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
  const [testRideOpen, setTestRideOpen] = useState(false);
  const [activeSwatches, setActiveSwatches] = useState<Record<string, number>>({});
  const [compareList, setCompareList] = useState<string[]>([]);

  const storySectionRef = useRef<HTMLElement>(null);
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const storyRightRef = useRef<HTMLDivElement>(null);
  const prevPillarRef = useRef(0);
  const lastDirRef = useRef(1);
  const [storyProgress, setStoryProgress] = useState(0);
  const [storyInView, setStoryInView] = useState(false);

  const [dailyKm, setDailyKm] = useState(15);
  const [showAssumptions, setShowAssumptions] = useState(false);
  const [ridingDays, setRidingDays] = useState(DEFAULT_ASSUMPTIONS.ridingDays);
  const [petrolPrice, setPetrolPrice] = useState(DEFAULT_ASSUMPTIONS.petrolPrice);
  const [petrolMileage, setPetrolMileage] = useState(DEFAULT_ASSUMPTIONS.petrolMileage);
  const [electricityTariff, setElectricityTariff] = useState(DEFAULT_ASSUMPTIONS.electricityTariff);
  const [evConsumption, setEvConsumption] = useState(DEFAULT_ASSUMPTIONS.evConsumption);

  const total = OFFICIAL_VEHICLES.length;
  const active = OFFICIAL_VEHICLES[activeIndex];

  const scooters = OFFICIAL_VEHICLES.filter((v) => v.category === 'scooter');
  const moped = OFFICIAL_VEHICLES.find((v) => v.category === 'moped')!;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, total]);

  useEffect(() => {
    const section = storySectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStoryInView(true);
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateProgressFromScroll = () => {
      const container = storyContainerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        setStoryInView(true);
      }
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;
      const scrolled = -rect.top;
      setStoryProgress(Math.max(0, Math.min(1, scrolled / scrollableDistance)));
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

  useIsomorphicLayoutEffect(() => {
    const container = storyRightRef.current;
    if (!container || !storyInView) return;
    const items = container.querySelectorAll(
      `[data-pillar-index="${activePillar}"] [data-pillar-item]`
    );
    if (!items.length) return;

    const reduce =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduce) {
      gsap.set(items, { opacity: 1, y: 0, scale: 1 });
      prevPillarRef.current = activePillar;
      return;
    }

    if (activePillar !== prevPillarRef.current) {
      lastDirRef.current = activePillar > prevPillarRef.current ? 1 : -1;
      prevPillarRef.current = activePillar;
    }
    const dir = lastDirRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 36 * dir },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activePillar, storyInView]);

  const scrollToPillar = (index: number) => {
    const container = storyContainerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top + window.scrollY;
    const scrollableDistance = container.offsetHeight - window.innerHeight;
    if (scrollableDistance <= 0) return;
    const targetRatio = (index + 0.5) / ELECTRIC_PILLARS.length;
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
  const petrolBarPct = Math.min(100, Math.round((monthlyPetrolCost / maxMonthlyCost) * 100));
  const electricBarPct = Math.max(
    4,
    Math.min(100, Math.round((monthlyElectricCost / maxMonthlyCost) * 100))
  );
  const sliderFillPct = ((dailyKm - 10) / (150 - 10)) * 100;

  const toggleCompare = (slug: string) => {
    setCompareList((prev) => {
      if (prev.includes(slug)) return prev.filter((item) => item !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  };

  const compareDockItems = OFFICIAL_VEHICLES.filter((v) =>
    compareList.includes(v.slug)
  ).map((v) => ({
    slug: v.slug,
    name: v.name,
  }));

  const renderVehicleCard = (vehicle: OfficialVehicle) => {
    const selectedSwatchIdx = activeSwatches[vehicle.id] ?? 0;
    const currentSwatch = vehicle.swatches[selectedSwatchIdx];
    const isCompared = compareList.includes(vehicle.slug);

    return (
      <article
        key={vehicle.id}
        className="group flex w-[84vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#F3F4F6] p-5 transition-colors hover:border-black/25 sm:p-6 md:w-auto md:max-w-none"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
              {vehicle.badge}
            </p>
            <h3 className="mt-1 truncate text-2xl font-medium tracking-[-0.02em] text-black">
              {vehicle.name}
            </h3>
            <p className="mt-0.5 text-sm text-neutral-600">{vehicle.tagline}</p>
          </div>
          <Link
            href={`/vehicles/${vehicle.slug}`}
            aria-label={`Explore ${vehicle.name}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Pure white image stage */}
        <div className="relative mt-5 flex h-52 w-full flex-col items-center justify-center rounded-2xl bg-white p-4 text-center sm:h-56">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-black">
            {vehicle.name} Image
          </span>
          {currentSwatch && (
            <span className="mt-1 text-[11px] text-neutral-500">
              {currentSwatch.name}
            </span>
          )}
        </div>

        {/* Swatches */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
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
                  className={`flex h-5 w-5 cursor-pointer items-center justify-center rounded-full transition-all ${
                    isSwatchActive
                      ? 'ring-1 ring-black ring-offset-2 ring-offset-[#F3F4F6]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span
                    style={{ backgroundColor: swatch.hex }}
                    className="h-3.5 w-3.5 rounded-full border border-black/15"
                  />
                </button>
              );
            })}
          </div>

          <label className="inline-flex shrink-0 cursor-pointer select-none items-center gap-1.5 text-xs text-neutral-600 hover:text-black">
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => toggleCompare(vehicle.slug)}
              className="h-3.5 w-3.5 cursor-pointer rounded border-black/25 accent-black"
            />
            <span>Compare</span>
          </label>
        </div>

        {/* Horizontal spec strip */}
        <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-medium text-neutral-700">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-black" />
            <span>Range: {vehicle.idcRange}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-black" />
            <span>{vehicle.topSpeed}</span>
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="inline-flex h-10 items-center justify-center rounded-full bg-black px-5 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            Explore {vehicle.name}
          </Link>
          <Link
            href={`/pricing?model=${vehicle.slug}`}
            className="text-xs font-medium text-neutral-700 underline underline-offset-4 hover:text-black"
          >
            Pricing
          </Link>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full overflow-x-clip bg-white text-black">
      {/* =====================================================================
          SECTION 1: SKOT-STYLE CUTOUT HERO BANNER
         ===================================================================== */}
      <section className="w-full bg-white px-4 pt-6 pb-10 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Headline */}
          <div>
            <h1 className="text-[42px] font-medium leading-[1.03] tracking-[-0.035em] text-black sm:text-[62px] lg:text-[74px]">
              <span className="flex flex-wrap items-center gap-3">
                <span>Silent fast</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black text-white sm:h-12 sm:w-12">
                  <Zap className="h-5 w-5 fill-white sm:h-6 sm:w-6" />
                </span>
              </span>
              <span className="block">electric Rides</span>
            </h1>
          </div>

          {/* Dynamic Colored Stage with True Carved White Corner Cutout */}
          <div
            style={{ backgroundColor: active.heroBg }}
            className="relative mt-12 min-h-[420px] rounded-[32px] transition-colors duration-700 ease-out sm:mt-16 sm:min-h-[480px] lg:mt-20 lg:min-h-[540px]"
          >
            {/* Subtle watermark behind vehicle */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[18vw] font-semibold uppercase leading-none tracking-[-0.05em] text-black/[0.04] lg:text-[180px]"
            >
              {active.category === 'moped' ? 'BHEEM' : 'FLIO'}
            </span>

            {/* Center Vehicle PNG Cutout Stage — Oversized Skot Breakout */}
            <div className="pointer-events-none relative z-10 flex h-[320px] w-full items-end justify-center sm:absolute sm:inset-x-0 sm:-top-24 sm:bottom-0 sm:h-auto lg:-top-36">
              <div className="relative h-[115%] w-[115%] max-w-[1100px] sm:h-[112%] sm:w-[95%] lg:h-[118%] lg:w-[88%]">
                <Image
                  src={active.image}
                  alt={active.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 1100px, 115vw"
                  className="scale-110 object-contain object-bottom sm:scale-125 lg:scale-135"
                />
              </div>
            </div>

            {/* Bottom-Left Seamless Carved White Cutout (with inverted concave corners) */}
            <div className="relative z-20 rounded-tr-[32px] bg-white pt-6 pr-6 pb-2 sm:absolute sm:bottom-0 sm:left-0 sm:w-[300px] sm:pt-7 sm:pr-7 sm:pb-4">
              {/* Top concave fillet curve */}
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="pointer-events-none absolute -top-8 left-0 hidden h-8 w-8 text-white sm:block"
              >
                <path d="M0,0 L0,32 L32,32 A32,32 0 0,1 0,0 Z" fill="currentColor" />
              </svg>

              {/* Right concave fillet curve */}
              <svg
                aria-hidden="true"
                viewBox="0 0 32 32"
                className="pointer-events-none absolute right-[-32px] bottom-0 hidden h-8 w-8 text-white sm:block"
              >
                <path d="M0,0 L0,32 L32,32 A32,32 0 0,1 0,0 Z" fill="currentColor" />
              </svg>

              <p className="text-3xl font-medium tracking-[-0.03em] text-black sm:text-[34px]">
                {active.name}
              </p>
              <p className="mt-0.5 text-xs font-medium text-neutral-500">
                {active.subtitle}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-neutral-600">
                {active.description}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setTestRideOpen(true)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center rounded-full bg-black px-4 text-xs font-semibold text-white transition hover:bg-neutral-800"
                >
                  Book Test Ride
                </button>
                <Link
                  href={`/vehicles/${active.slug}`}
                  className="text-xs font-medium text-black underline underline-offset-4 hover:opacity-70"
                >
                  Explore
                </Link>
              </div>
            </div>

            {/* Sliding Line Progress Indicator */}
            <div className="relative z-20 flex items-center gap-2 px-6 pt-4 pb-6 sm:absolute sm:right-8 sm:bottom-6 sm:left-[324px] sm:p-0">
              {OFFICIAL_VEHICLES.map((model, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show ${model.name}`}
                    className="group relative h-6 flex-1 cursor-pointer overflow-hidden"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-black/15 transition-colors group-hover:bg-black/30" />
                    <span
                      className={`absolute top-1/2 left-0 h-[2px] -translate-y-1/2 rounded-full bg-black transition-all duration-500 ease-out ${
                        isCurrent ? 'w-full' : 'w-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: SCOOTERS ONLY (Flio Neo, Flio Pro, Flio Max)
         ===================================================================== */}
      <section className="w-full bg-white px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Everyday Electric
              </p>
              <SplitText
                text="Electric Scooters."
                tag="h2"
                effect="rise"
                splitType="words"
                delay={50}
                duration={0.7}
                rootMargin="0px"
                textAlign="left"
                className="mt-2 text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-black sm:text-4xl lg:text-[44px]"
              />
            </div>
            <p className="max-w-sm text-sm text-neutral-600">
              Three distinct scooters crafted for daily city commutes—Flio Neo,
              Flio Pro, and Flio Max.
            </p>
          </div>

          <AnimatedContent
            distance={28}
            scale={0.97}
            duration={0.55}
            ease="power3.out"
            initialOpacity={0}
            stagger={0.07}
            threshold={0.08}
            once={true}
            className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {scooters.map(renderVehicleCard)}
          </AnimatedContent>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: MOPED ONLY (Bheem Plus Shakthi)
         ===================================================================== */}
      <section className="w-full bg-[#F3F4F6] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Heavy-Duty Utility
              </p>
              <h2 className="mt-2 text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-black sm:text-4xl lg:text-[44px]">
                Electric Moped.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-neutral-600">
              Built to carry your daily hustle with rugged tubular framing and
              zero tailpipe emissions.
            </p>
          </div>

          <article className="grid grid-cols-1 gap-6 overflow-hidden rounded-[28px] border border-black/10 bg-white p-5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Image stage */}
            <div className="flex h-64 flex-col items-center justify-center rounded-2xl bg-[#F3F4F6] p-6 text-center sm:h-80 lg:col-span-7 lg:h-[360px]">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-black">
                {moped.name} Image
              </span>
              <span className="mt-1 text-xs text-neutral-500">
                {moped.swatches[activeSwatches[moped.id] ?? 0]?.name}
              </span>
            </div>

            {/* Content */}
            <div className="flex flex-col lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                {moped.badge}
              </p>
              <h3 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-black sm:text-4xl">
                {moped.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {moped.description}
              </p>

              {/* Swatches */}
              <div className="mt-5 flex items-center gap-2">
                {moped.swatches.map((swatch, sIdx) => {
                  const isSwatchActive = (activeSwatches[moped.id] ?? 0) === sIdx;
                  return (
                    <button
                      key={swatch.name}
                      type="button"
                      onClick={() =>
                        setActiveSwatches((prev) => ({
                          ...prev,
                          [moped.id]: sIdx,
                        }))
                      }
                      aria-label={`${moped.name} in ${swatch.name}`}
                      className={`flex h-6 w-6 cursor-pointer items-center justify-center rounded-full ${
                        isSwatchActive
                          ? 'ring-1 ring-black ring-offset-2'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="h-4 w-4 rounded-full border border-black/15"
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-y border-black/10 py-4 text-xs">
                <div>
                  <p className="text-neutral-500">IDC range*</p>
                  <p className="mt-1 text-base font-semibold text-black">
                    {moped.idcRange}
                  </p>
                </div>
                <div>
                  <p className="text-neutral-500">Top speed*</p>
                  <p className="mt-1 text-base font-semibold text-black">
                    {moped.topSpeed}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={`/vehicles/${moped.slug}`}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-black px-6 text-xs font-semibold text-white transition hover:bg-neutral-800"
                >
                  Explore {moped.name}
                </Link>
                <button
                  type="button"
                  onClick={() => toggleCompare(moped.slug)}
                  className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white px-5 text-xs font-medium text-black transition hover:bg-[#F3F4F6]"
                >
                  {compareList.includes(moped.slug)
                    ? 'Added to compare'
                    : 'Compare'}
                </button>
              </div>
            </div>
          </article>

          <p className="mt-5 text-xs text-neutral-500">
            *Brochure figures. Specifications depend on battery and variant.
            Actual range varies.
          </p>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: LESS FUEL. MORE LIFE. (Monochrome Black Sticky Stage)
         ===================================================================== */}
      <section
        ref={storySectionRef}
        aria-labelledby="electric-story-heading"
        className="relative w-full bg-black text-white"
      >
        {/* MOBILE / TABLET (< lg) */}
        <div className="relative z-10 px-4 py-16 sm:px-6 lg:hidden">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">
            Everyday is full of possibility
          </p>
          <h2 className="mt-2.5 text-3xl font-medium leading-[1.08] tracking-tight text-white sm:text-4xl">
            Less fuel.
            <span className="block text-neutral-400">More life.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300">
            There&apos;s more to switching electric than a different way to
            ride. It&apos;s a little more room for what matters.
          </p>

          <div className="mt-10 space-y-5">
            {ELECTRIC_PILLARS.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <div
                  key={pillar.number}
                  className="rounded-3xl border border-white/15 bg-neutral-950 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-light tracking-tight text-white">
                      {pillar.number}
                    </span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-medium tracking-tight text-white">
                    {pillar.titleTop}{' '}
                    <span className="font-normal italic text-neutral-400">
                      {pillar.titleAccent}
                    </span>
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-300">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] tracking-wider text-neutral-300"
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

        {/* DESKTOP (lg+) */}
        <div
          ref={storyContainerRef}
          className="relative hidden w-full lg:block lg:h-[calc(100vh+1400px)]"
        >
          <div className="sticky top-0 flex h-screen w-full flex-col justify-between px-8 py-12 xl:px-14">
            <div aria-hidden="true" className="h-4" />

            <div className="relative z-10 grid w-full grid-cols-12 items-center gap-8">
              <div className="col-span-1 flex flex-col items-start">
                <div className="flex flex-col items-center gap-2.5">
                  {ELECTRIC_PILLARS.map((pillar, idx) => {
                    const isCurrent = idx === activePillar;
                    const isPassed = idx < activePillar;
                    return (
                      <button
                        key={pillar.number}
                        type="button"
                        onClick={() => scrollToPillar(idx)}
                        className="group flex cursor-pointer items-center gap-2.5 py-1"
                      >
                        <span
                          className={`h-2.5 w-2.5 rounded-full transition-all ${
                            isCurrent
                              ? 'scale-110 bg-white ring-4 ring-white/20'
                              : isPassed
                                ? 'bg-white/60'
                                : 'bg-white/20 group-hover:bg-white/50'
                          }`}
                        />
                        <span
                          className={`font-mono text-xs tracking-wider ${
                            isCurrent ? 'font-semibold text-white' : 'text-white/50'
                          }`}
                        >
                          {pillar.number}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="col-span-5 border-r border-white/15 pr-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-400">
                  Everyday is full of possibility
                </p>
                <h2
                  id="electric-story-heading"
                  className="mt-3 text-4xl font-medium leading-[1.08] tracking-tight text-white xl:text-5xl"
                >
                  Less fuel.
                  <span className="block text-neutral-400">More life.</span>
                </h2>
                <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-neutral-300">
                  There&apos;s more to switching electric than a different way
                  to ride. It&apos;s a little more room for what matters.
                </p>
              </div>

              <div ref={storyRightRef} className="col-span-6 grid grid-cols-1 pl-4 xl:pl-10">
                {ELECTRIC_PILLARS.map((pillar, idx) => {
                  const isCurrent = idx === activePillar;
                  const showCurrent = isCurrent && storyInView;
                  const Icon = pillar.Icon;
                  return (
                    <div
                      key={pillar.number}
                      data-pillar-index={idx}
                      aria-hidden={!isCurrent}
                      className={`col-start-1 row-start-1 ${
                        showCurrent
                          ? 'opacity-100'
                          : 'pointer-events-none select-none opacity-0'
                      }`}
                    >
                      <div data-pillar-item className="flex items-baseline gap-4">
                        <span className="text-6xl font-light leading-none tracking-tight text-white">
                          {pillar.number}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                          / 03 • {pillar.eyebrow}
                        </span>
                        <span className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                      </div>

                      <h3
                        data-pillar-item
                        className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight text-white xl:text-[44px]"
                      >
                        {pillar.titleTop}
                        <span className="block font-normal italic text-neutral-400">
                          {pillar.titleAccent}
                        </span>
                      </h3>

                      <p
                        data-pillar-item
                        className="mt-5 max-w-lg text-[15px] leading-relaxed text-neutral-300"
                      >
                        {pillar.description}
                      </p>

                      <div data-pillar-item className="mt-6 flex flex-wrap gap-2">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-neutral-200"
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

            <div className="relative z-10 grid w-full grid-cols-3 gap-6 pt-4">
              {ELECTRIC_PILLARS.map((pillar, idx) => {
                const isCurrent = idx === activePillar;
                const segmentFill = Math.max(
                  0,
                  Math.min(100, (storyProgress * ELECTRIC_PILLARS.length - idx) * 100)
                );
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onClick={() => scrollToPillar(idx)}
                    className="cursor-pointer text-left"
                  >
                    <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        style={{ width: `${segmentFill}%` }}
                        className="h-full bg-white transition-[width] duration-150 ease-out"
                      />
                    </div>
                    <p
                      className={`mt-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${
                        isCurrent ? 'font-semibold text-white' : 'text-white/50'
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
      </section>

      {/* =====================================================================
          SECTION 5: SAVINGS CALCULATOR (Monochrome)
         ===================================================================== */}
      <section
        aria-labelledby="savings-calculator-heading"
        className="w-full bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
            Good for your everyday budget
          </p>
          <h2
            id="savings-calculator-heading"
            className="mt-2 text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-black sm:text-4xl lg:text-[42px]"
          >
            Small switches. Real possibilities.
          </h2>
          <p className="mt-2.5 text-sm text-neutral-600 sm:text-[15px]">
            Your commute has a cost. See how the energy numbers compare.
          </p>

          <div className="mt-8 grid w-full grid-cols-1 overflow-hidden rounded-[24px] border border-black/10 lg:grid-cols-12">
            {/* Left panel */}
            <div className="flex flex-col justify-between bg-[#F3F4F6] p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500">
                  Make the switch
                </p>
                <h3 className="mt-1.5 text-xl font-medium tracking-tight text-black sm:text-2xl">
                  Your commute. Your savings.
                </h3>

                <div className="mt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="daily-km-slider" className="text-xs font-medium text-neutral-800">
                      How far do you ride each day?
                    </label>
                    <div className="shrink-0 text-right">
                      <span className="text-3xl font-medium tracking-tight text-black">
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
                      background: `linear-gradient(to right, #000000 0%, #000000 ${sliderFillPct}%, #D1D5DB ${sliderFillPct}%, #D1D5DB 100%)`,
                    }}
                    className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full accent-black"
                  />

                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>10 km</span>
                    <span>80 km</span>
                    <span>150 km</span>
                  </div>

                  <p className="mt-3.5 text-xs text-neutral-600">
                    {monthlyKm.toLocaleString('en-IN')} km a month, riding {safeDays} days.
                  </p>
                </div>

                <div className="mt-5 border-t border-black/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAssumptions((prev) => !prev)}
                    aria-expanded={showAssumptions}
                    className="flex w-full cursor-pointer items-center justify-between text-xs font-medium text-black"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      <span>Adjust your assumptions</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        showAssumptions ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showAssumptions && (
                    <div className="mt-4 space-y-3">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <label className="block text-[11px] text-neutral-700">
                          Riding days / month
                          <input
                            type="number"
                            min={1}
                            max={31}
                            value={ridingDays}
                            onChange={(e) => setRidingDays(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black outline-none focus:border-black"
                          />
                        </label>
                        <label className="block text-[11px] text-neutral-700">
                          Petrol price (₹/L)
                          <input
                            type="number"
                            min={1}
                            max={250}
                            value={petrolPrice}
                            onChange={(e) => setPetrolPrice(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black outline-none focus:border-black"
                          />
                        </label>
                        <label className="block text-[11px] text-neutral-700">
                          Petrol mileage (km/L)
                          <input
                            type="number"
                            min={5}
                            max={120}
                            value={petrolMileage}
                            onChange={(e) => setPetrolMileage(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black outline-none focus:border-black"
                          />
                        </label>
                        <label className="block text-[11px] text-neutral-700">
                          Electricity tariff (₹/kWh)
                          <input
                            type="number"
                            min={0}
                            max={50}
                            step="0.5"
                            value={electricityTariff}
                            onChange={(e) => setElectricityTariff(Number(e.target.value))}
                            className="mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-black outline-none focus:border-black"
                          />
                        </label>
                      </div>
                      <button
                        type="button"
                        onClick={resetAssumptions}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-medium text-neutral-600 underline underline-offset-4 hover:text-black"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset assumptions</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-black/10 pt-3 text-[11px] leading-relaxed text-neutral-500">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <p>
                  Illustrative energy costs, not a range claim. Maintenance,
                  purchase price, finance, and insurance are excluded.
                </p>
              </div>
            </div>

            {/* Right panel (Solid Black) */}
            <div className="flex flex-col justify-between bg-black p-6 text-white sm:p-8 lg:col-span-6">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                  Everyday electric
                </p>
                <p className="mt-4 text-xs text-neutral-300">
                  Estimated energy savings per year
                </p>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-4xl font-medium tracking-tight text-white">
                    ₹{yearlySavings.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-neutral-400">/ year</span>
                </div>
                <p className="mt-2 text-xs text-neutral-300">
                  ₹{Math.round(monthlySavings).toLocaleString('en-IN')} more in
                  your pocket each month.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-neutral-300">
                        <Fuel className="h-3.5 w-3.5" />
                        <span>Petrol vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹{Math.round(monthlyPetrolCost).toLocaleString('en-IN')} /mo
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        style={{ width: `${petrolBarPct}%` }}
                        className="h-full rounded-full bg-neutral-400 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-neutral-300">
                        <Zap className="h-3.5 w-3.5" />
                        <span>Electric vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹{Math.round(monthlyElectricCost).toLocaleString('en-IN')} /mo
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        style={{ width: `${electricBarPct}%` }}
                        className="h-full rounded-full bg-white transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="text-[11px] text-neutral-400">Petrol energy cost</p>
                  <p className="mt-1 text-2xl font-medium text-white">
                    ₹{petrolCostPerKm.toFixed(2)}
                    <span className="ml-1 text-xs font-normal text-neutral-400">/km</span>
                  </p>
                </div>
                <div className="border-l border-white/15 pl-4">
                  <p className="text-[11px] text-neutral-400">Electric energy cost</p>
                  <p className="mt-1 text-2xl font-medium text-white">
                    ₹{electricCostPerKm.toFixed(2)}
                    <span className="ml-1 text-xs font-normal text-neutral-400">/km</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OwnershipConfidence />
      <TestRideBanner />
      <CompareDock
        selected={compareDockItems}
        max={3}
        onRemove={toggleCompare}
        onClear={() => setCompareList([])}
      />

      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        defaultModel={active.name}
        mode="test-ride"
      />
    </div>
  );
}