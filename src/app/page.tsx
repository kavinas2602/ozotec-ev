'use client';

import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import TestRideModal from '@/components/test-ride/TestRideModal';
import OwnershipConfidence from './_components/OwnershipConfidence';
import TestRideBanner from './_components/TestRideBanner';
import CompareDock from './_components/CompareDock';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';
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

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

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
  const [testRideOpen, setTestRideOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] =
    useState<VehicleCategory>('all');
  const [activeSwatches, setActiveSwatches] = useState<Record<string, number>>(
    {}
  );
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

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex, total]);

  useEffect(() => {
    setVisible(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setVisible(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  useEffect(() => {
    const section = storySectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStoryInView(true);
        }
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
      gsap.set(items, {
        opacity: 1,
        y: 0,
        scale: 1,
        clearProps: 'filter,transform',
      });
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
        {
          opacity: 0,
          y: 44 * dir,
          scale: 0.92,
          filter: 'blur(4px)',
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.06,
          ease: 'back.out(1.25)',
          clearProps: 'filter,transform',
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activePillar, storyInView]);

  const scrollToPillar = (index: number) => {
    const container = storyContainerRef.current;
    if (!container) return;

    const containerTop =
      container.getBoundingClientRect().top + window.scrollY;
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
    setCompareList((prev) => {
      if (prev.includes(slug)) return prev.filter((item) => item !== slug);
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  };

  const compareDockItems = SHOWCASE_VEHICLES.filter((v) =>
    compareList.includes(v.slug)
  ).map((v) => ({
    slug: v.slug,
    name: v.name,
  }));

  const renderShowcaseCard = (vehicle: ShowcaseVehicle) => {
    const selectedSwatchIdx = activeSwatches[vehicle.id] ?? 0;
    const currentSwatch = vehicle.swatches[selectedSwatchIdx];
    const isCompared = compareList.includes(vehicle.slug);

    return (
      <article
        key={vehicle.id}
        className="group min-w-0 shrink-0 w-[80vw] max-w-[300px] snap-start md:w-auto md:max-w-none rounded-[22px] border border-[#E4EAE1] dark:border-2 dark:border-white/30 bg-white dark:bg-black overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-md"
      >
        {/* Full upper section image stage */}
        <div className="relative h-52 sm:h-60 md:h-64 w-full bg-[#F3F5F1] dark:bg-neutral-950 overflow-hidden">
          <div className="w-full h-full border-b border-[#1F4532]/25 dark:border-b-2 dark:border-[#52B788]/50 bg-[#F3F5F1] dark:bg-neutral-950 flex flex-col items-center justify-center text-center px-4 transition-transform duration-300 group-hover:scale-[1.03]">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-[#52B788]">
              {vehicle.name} Image
            </span>
            {currentSwatch && (
              <span className="mt-1 text-[11px] text-neutral-500 dark:text-white">
                {currentSwatch.name}
              </span>
            )}
          </div>
        </div>

        {/* Card body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg sm:text-xl font-medium tracking-tight text-neutral-950 dark:text-white truncate">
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
                    className={`w-4.5 h-4.5 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isSwatchActive
                        ? 'ring-1 ring-neutral-400 dark:ring-white ring-offset-1 dark:ring-offset-black'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: swatch.hex }}
                      className="w-3.5 h-3.5 rounded-full border border-black/15 dark:border-white/30"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-1 text-xs sm:text-[13px] text-neutral-500 dark:text-white">
            {vehicle.tagline}
          </p>

          <div className="mt-3.5 mb-4 grid grid-cols-2 gap-3">
            <div>
              <p className="inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-white">
                <Zap className="w-3 h-3 text-neutral-500 dark:text-white shrink-0" />
                <span>IDC range*</span>
              </p>
              <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-neutral-950 dark:text-white">
                {vehicle.idcRange}
              </p>
            </div>

            <div>
              <p className="inline-flex items-center gap-1 text-[11px] text-neutral-500 dark:text-white">
                <Gauge className="w-3 h-3 text-neutral-500 dark:text-white shrink-0" />
                <span>Top speed*</span>
              </p>
              <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-neutral-950 dark:text-white">
                {vehicle.topSpeed}
              </p>
            </div>
          </div>

          <div className="mt-auto pt-3.5 border-t border-[#E4EAE1] dark:border-white/25">
            <Link
              href={`/pricing?model=${vehicle.slug}`}
              className="inline-block text-xs font-medium text-neutral-700 dark:text-white underline underline-offset-4 decoration-neutral-400 dark:decoration-white/60 hover:text-[#52B788] dark:hover:text-[#52B788] hover:decoration-[#52B788] dark:hover:decoration-[#52B788] transition-colors"
            >
              View pricing &amp; configurations
            </Link>

            <div className="mt-3.5 flex items-center justify-between gap-2.5">
              <Button
                variant="default"
                className="h-9 px-4 rounded-full text-xs font-medium justify-center whitespace-nowrap"
                render={<Link href={`/vehicles/${vehicle.slug}`} />}
              >
                Explore {vehicle.name}
              </Button>

              <label className="inline-flex items-center gap-1.5 text-xs text-neutral-600 dark:text-white hover:text-neutral-950 dark:hover:text-[#52B788] cursor-pointer select-none shrink-0">
                <input
                  type="checkbox"
                  checked={isCompared}
                  onChange={() => toggleCompare(vehicle.slug)}
                  className="w-3.5 h-3.5 rounded border-neutral-300 dark:border-white/40 accent-[#1F4532] cursor-pointer"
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
    <div className="w-full bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white overflow-x-clip transition-colors duration-200">
      {/* =====================================================================
          SECTION 1: HERO STAGE
         ===================================================================== */}
      <section className="relative w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-12 pb-12 sm:pb-20">
          <div className="relative z-30 flex items-end justify-between gap-4">
            <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-medium tracking-tight text-neutral-950 dark:text-white leading-[1.06]">
              <span className="inline-flex items-center gap-3 sm:gap-4">
                <SplitText
                  text="Your everyday"
                  tag="span"
                  effect="rise"
                  splitType="words"
                  delay={60}
                  duration={0.75}
                  trigger="load"
                  textAlign="left"
                  className="inline-block"
                />
                <span className="hidden sm:inline-flex items-center gap-1.5 align-middle">
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-[#DCE6D8] dark:bg-[#192A21] inline-flex items-center justify-center text-[#52B788]"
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
              <span className="block mt-1">
                <SplitText
                  text="electric Moped"
                  tag="span"
                  effect="rise"
                  splitType="words"
                  delay={90}
                  duration={0.8}
                  trigger="load"
                  textAlign="left"
                  className="inline-block"
                />
              </span>
            </h1>
          </div>

          {/* MOBILE VIEW (< lg) */}
          <div className="lg:hidden mt-6">
            <div className="bg-[#DCE9D8] dark:bg-[#131D18] dark:border dark:border-white/10 rounded-3xl p-5 sm:p-8 flex flex-col items-center text-center">
              <div
                key={`mob-${active.id}`}
                className={`w-full max-w-sm h-72 sm:h-80 rounded-2xl border-2 border-dashed border-[#1F4532]/30 dark:border-[#52B788]/35 bg-white/55 dark:bg-white/5 transition-[transform,opacity] duration-700 ease-out ${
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
                  type="button"
                  onClick={() => setTestRideOpen(true)}
                  className="w-full h-11 justify-center bg-white/80 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800 cursor-pointer"
                >
                  Book Test Ride
                </Button>
              </div>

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
                      <h2 className="text-2xl font-medium text-neutral-950 dark:text-white">
                        {model.name}
                      </h2>
                      <p className="text-xs font-medium text-[#52B788] mt-0.5">
                        {model.subtitle}
                      </p>
                      <p className="mt-2.5 text-sm text-neutral-700 dark:text-white leading-relaxed">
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
                      : 'bg-[#E5EFE2] text-neutral-700 hover:bg-[#D5E6D0] dark:bg-[#131D18] dark:text-white dark:hover:bg-[#1D2D25]'
                  }`}
                >
                  {model.name}
                </button>
              ))}
            </div>
          </div>

          {/* DESKTOP VIEW (lg+) */}
          <div className="hidden lg:block relative mt-14 [--stage-bg:#DCE9D8] dark:[--stage-bg:#131D18] [--cutout-bg:#ffffff] dark:[--cutout-bg:#0a0a0a]">
            <div className="relative w-full min-h-[640px] xl:min-h-[680px] bg-[var(--stage-bg)] rounded-[36px] rounded-tr-none">
              <div
                aria-hidden="true"
                className="absolute -top-12 right-0 w-72 xl:w-80 h-12 bg-[var(--stage-bg)] rounded-tl-[32px] rounded-tr-[36px]"
              />
              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 32px at 0 0, transparent 31.5px, var(--stage-bg) 32px)',
                }}
                className="pointer-events-none absolute -top-8 right-72 xl:right-80 w-8 h-8"
              />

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
                  type="button"
                  onClick={() => setTestRideOpen(true)}
                  className="w-full h-11 justify-center bg-white/90 hover:bg-[#1F4532] hover:text-white dark:bg-neutral-900 dark:text-white dark:hover:bg-[#1F4532] dark:hover:text-white cursor-pointer"
                >
                  Book Test Ride
                </Button>
              </div>

              <div className="absolute bottom-0 left-0 z-30 w-[330px] xl:w-[365px] h-[240px] xl:h-[260px] bg-[var(--cutout-bg)] rounded-tr-[36px] pt-8 pr-8 flex flex-col justify-start">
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
                          <h2 className="text-3xl font-medium tracking-tight text-neutral-950 dark:text-white">
                            {model.name}
                          </h2>
                          <p className="text-xs font-medium text-neutral-500 dark:text-white mt-1">
                            {model.subtitle}
                          </p>
                        </div>

                        <p
                          className={`mt-4 text-sm text-neutral-600 dark:text-white leading-relaxed transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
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

              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 36px at 36px 0, transparent 35.5px, var(--cutout-bg) 36px)',
                }}
                className="pointer-events-none absolute left-0 bottom-[240px] xl:bottom-[260px] z-30 w-9 h-9"
              />
              <span
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle 36px at 36px 0, transparent 35.5px, var(--cutout-bg) 36px)',
                }}
                className="pointer-events-none absolute bottom-0 left-[330px] xl:left-[365px] z-30 w-9 h-9"
              />

              <div className="absolute bottom-8 right-8 z-30 w-[240px]">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono tracking-[0.18em] text-[#52B788]">
                    <strong className="text-neutral-950 dark:text-white font-semibold">
                      0{activeIndex + 1}
                    </strong>{' '}
                    / 0{total}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(prevIndex)}
                      aria-label={`Previous: ${MODELS[prevIndex].name}`}
                      className="w-8 h-8 rounded-full border border-[#1F4532]/20 bg-white/70 hover:bg-[#1F4532] hover:text-white hover:border-[#1F4532] text-[#1F4532] dark:border-white/20 dark:bg-neutral-900/80 dark:text-[#52B788] dark:hover:bg-[#1F4532] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronUp className="w-4 h-4 -rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(nextIndex)}
                      aria-label={`Next: ${MODELS[nextIndex].name}`}
                      className="w-8 h-8 rounded-full border border-[#1F4532]/20 bg-white/70 hover:bg-[#1F4532] hover:text-white hover:border-[#1F4532] text-[#1F4532] dark:border-white/20 dark:bg-neutral-900/80 dark:text-[#52B788] dark:hover:bg-[#1F4532] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronDown className="w-4 h-4 -rotate-90" />
                    </button>
                  </div>
                </div>

                <div className="w-full h-[2px] rounded-full bg-[#1F4532]/15 dark:bg-white/20 overflow-hidden">
                  <span
                    key={`bar-${active.id}`}
                    className={`block h-full w-full bg-[#1F4532] dark:bg-[#52B788] origin-left transition-transform duration-[6000ms] ease-linear ${
                      visible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-neutral-500 dark:text-white">
                  <span>Next up</span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(nextIndex)}
                    className="font-medium text-neutral-900 dark:text-white hover:text-[#52B788] dark:hover:text-[#52B788] transition-colors cursor-pointer"
                  >
                    {MODELS[nextIndex].name} →
                  </button>
                </div>
              </div>
            </div>

            <div
              key={`png-${active.id}`}
              className={`absolute left-[365px] xl:left-[400px] right-[275px] xl:right-[285px] -top-14 bottom-8 z-20 pointer-events-none flex items-center justify-center transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                visible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-95'
              }`}
            >
              <div className="w-full h-full rounded-3xl border-2 border-dashed border-[#1F4532]/30 dark:border-[#52B788]/35 bg-white/55 dark:bg-white/5" />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: MEET YOUR EVERYDAY COMPANION
         ===================================================================== */}
      <section className="w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24">
        <div className="w-full max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="min-w-0">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#52B788]">
                Meet your everyday companion
              </p>
              <SplitText
                text="A ride for your kind of life."
                tag="h2"
                effect="rise"
                splitType="words"
                delay={55}
                duration={0.75}
                rootMargin="0px"
                textAlign="left"
                className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-neutral-950 dark:text-white leading-[1.08]"
              />
            </div>

            <div
              role="tablist"
              aria-label="Filter vehicles by category"
              className="shrink-0 self-start md:self-auto inline-flex items-center gap-1 rounded-full bg-[#F4F6F2] dark:bg-[#131D18] border border-[#E3E9E0] dark:border-white/20 p-1"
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
                    className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#1F4532] text-white shadow-xs'
                        : 'text-neutral-600 dark:text-white hover:text-neutral-950 dark:hover:text-[#52B788]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile (< md) */}
          <div className="mt-7 space-y-8 md:hidden">
            {selectedCategory === 'all' ? (
              <>
                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-neutral-950 dark:text-white">
                    Scooters
                  </h3>
                  <AnimatedContent
                    distance={32}
                    scale={0.94}
                    duration={0.55}
                    ease="back.out(1.2)"
                    initialOpacity={0}
                    stagger={0.08}
                    threshold={0.05}
                    once={true}
                    className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {scooterVehicles.map(renderShowcaseCard)}
                  </AnimatedContent>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-semibold tracking-tight text-neutral-950 dark:text-white">
                    Utilities
                  </h3>
                  <AnimatedContent
                    distance={32}
                    scale={0.94}
                    duration={0.55}
                    ease="back.out(1.2)"
                    initialOpacity={0}
                    stagger={0.08}
                    threshold={0.05}
                    once={true}
                    className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {utilityVehicles.map(renderShowcaseCard)}
                  </AnimatedContent>
                </div>
              </>
            ) : (
              <AnimatedContent
                key={selectedCategory}
                distance={32}
                scale={0.94}
                duration={0.55}
                ease="back.out(1.2)"
                initialOpacity={0}
                stagger={0.08}
                threshold={0.05}
                once={true}
                className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {filteredVehicles.map(renderShowcaseCard)}
              </AnimatedContent>
            )}
          </div>

          {/* Desktop (md+) */}
          <AnimatedContent
            distance={28}
            scale={0.96}
            duration={0.55}
            ease="power3.out"
            initialOpacity={0}
            stagger={0.08}
            threshold={0.08}
            once={true}
            className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
          >
            {filteredVehicles.map(renderShowcaseCard)}
          </AnimatedContent>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-neutral-500 dark:text-white">
              *Brochure figures. Specifications depend on the battery and variant.
              Actual range varies.
            </p>

            <div className="flex items-center gap-5 self-start sm:self-auto">
              {compareList.length >= 2 && (
                <Link
                  href={`/compare?models=${compareList.join(',')}`}
                  className="font-semibold text-[#52B788] underline underline-offset-4"
                >
                  Compare selected ({compareList.length})
                </Link>
              )}

              <Link
                href="/vehicles"
                className="font-medium text-neutral-950 dark:text-white underline underline-offset-4 decoration-neutral-400 dark:decoration-white/60 hover:text-[#52B788] dark:hover:text-[#52B788] hover:decoration-[#52B788] dark:hover:decoration-[#52B788] transition-colors"
              >
                View all 5 vehicles
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: LESS FUEL. MORE LIFE. (Full-Width Dark Sticky Stage)
         ===================================================================== */}
      <section
        ref={storySectionRef}
        aria-labelledby="electric-story-heading"
        className="w-full bg-[#0D1310] text-white relative dark:border-y dark:border-white/10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -right-24 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full opacity-20 blur-3xl transition-transform duration-700 ease-out"
            style={{
              background:
                'radial-gradient(circle, rgba(82,183,136,0.35) 0%, rgba(13,19,16,0) 70%)',
              transform: `translateY(${(activePillar - 1) * 45}px)`,
            }}
          />
        </div>

        {/* MOBILE / TABLET (< lg) */}
        <div className="lg:hidden relative z-10 px-4 sm:px-6 py-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#52B788]">
            Everyday is full of possibility
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-medium tracking-tight text-white leading-[1.08]">
            Less fuel.
            <span className="block">More life.</span>
          </h2>
          <p className="mt-4 text-sm text-white leading-relaxed max-w-md">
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

          <AnimatedContent
            distance={28}
            scale={0.96}
            duration={0.55}
            ease="power3.out"
            initialOpacity={0}
            stagger={0.08}
            threshold={0.08}
            once={true}
            className="mt-10 space-y-5"
          >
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
                  <p className="mt-2.5 text-sm text-white leading-relaxed">
                    {pillar.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#0D1310] border border-[#24362C] text-[10px] font-mono tracking-wider text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </AnimatedContent>
        </div>

        {/* DESKTOP (lg+) */}
        <div
          ref={storyContainerRef}
          className="hidden lg:block relative lg:h-[calc(100vh+1800px)] w-full"
        >
          <div className="sticky top-0 h-screen w-full px-8 xl:px-14 flex flex-col justify-between py-12">
            <div aria-hidden="true" className="h-4" />

            <div className="relative z-10 w-full grid grid-cols-12 items-center gap-8">
              {/* Stepper Rail */}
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
                            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                              isCurrent
                                ? 'bg-[#52B788] ring-4 ring-[#52B788]/20 scale-115'
                                : isPassed
                                  ? 'bg-[#52B788]/80'
                                  : 'bg-[#25362D] group-hover:bg-[#52B788]/60'
                            }`}
                          />
                          <span
                            className={`text-xs font-mono tracking-wider transition-colors duration-300 ${
                              isCurrent
                                ? 'font-semibold text-[#52B788]'
                                : isPassed
                                  ? 'text-white'
                                  : 'text-white/70 group-hover:text-white'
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

              {/* Left Pinned Copy */}
              <div className="col-span-5 pr-8 border-r border-[#1F2E26]">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#52B788]">
                  Everyday is full of possibility
                </p>
                <div id="electric-story-heading">
                  <SplitText
                    text="Less fuel. More life."
                    tag="h2"
                    effect="rise"
                    splitType="words"
                    delay={65}
                    duration={0.8}
                    rootMargin="0px"
                    textAlign="left"
                    className="mt-3 text-4xl xl:text-5xl font-medium tracking-tight text-white leading-[1.08]"
                  />
                </div>
                <p className="mt-5 text-[15px] text-white leading-relaxed max-w-sm">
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

              {/* Right Editorial Showcase */}
              <div
                ref={storyRightRef}
                className="col-span-6 pl-4 xl:pl-10 grid grid-cols-1"
              >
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
                          : 'opacity-0 pointer-events-none select-none'
                      }`}
                    >
                      <div
                        data-pillar-item
                        className="flex items-baseline gap-4"
                      >
                        <span className="text-6xl font-light tracking-tight text-white leading-none">
                          {pillar.number}
                        </span>
                        <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#52B788]">
                          / 03 • {pillar.eyebrow}
                        </span>
                        <span className="ml-auto w-11 h-11 rounded-2xl bg-[#141F19] border border-[#24362C] text-[#52B788] inline-flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </span>
                      </div>

                      <h3
                        data-pillar-item
                        className="mt-6 text-4xl xl:text-[44px] font-medium tracking-tight text-white leading-[1.1]"
                      >
                        {pillar.titleTop}
                        <span className="block text-[#52B788] italic font-normal">
                          {pillar.titleAccent}
                        </span>
                      </h3>

                      <p
                        data-pillar-item
                        className="mt-5 text-[15px] text-white leading-relaxed max-w-lg"
                      >
                        {pillar.description}
                      </p>

                      <div
                        data-pillar-item
                        className="mt-6 flex flex-wrap items-center gap-2"
                      >
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full bg-[#131C17] border border-[#24362C] text-[10px] font-mono uppercase tracking-[0.1em] text-white"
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

            {/* Bottom Progress Bar */}
            <div className="relative z-10 w-full grid grid-cols-3 gap-6 pt-4">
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
                      className={`mt-2.5 text-[11px] font-mono tracking-[0.12em] uppercase transition-colors duration-300 ${
                        isCurrent
                          ? 'font-semibold text-white'
                          : 'text-white/70 group-hover:text-white'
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
          SECTION 4: SMALL SWITCHES. REAL POSSIBILITIES.
         ===================================================================== */}
      <section
        aria-labelledby="savings-calculator-heading"
        className="w-full bg-white dark:bg-neutral-950 pt-16 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="w-full max-w-[1440px] mx-auto">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#52B788]">
              Good for your everyday budget
            </p>
            <div id="savings-calculator-heading">
              <SplitText
                text="Small switches. Real possibilities."
                tag="h2"
                effect="rise"
                splitType="words"
                delay={55}
                duration={0.75}
                rootMargin="0px"
                textAlign="left"
                className="mt-2 text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-tight text-neutral-950 dark:text-white leading-[1.08]"
              />
            </div>
            <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-600 dark:text-white">
              Your commute has a cost. See how the energy numbers compare.
            </p>
          </div>

          <AnimatedContent
            distance={50}
            scale={0.92}
            duration={0.65}
            ease="back.out(1.25)"
            initialOpacity={0}
            threshold={0.12}
            trigger="scroll"
            once={true}
            className="mt-7 sm:mt-8 w-full rounded-[22px] border border-[#E2E8DF] dark:border-white/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm"
          >
            {/* LEFT PANEL (Soft Sage in Light, Forest Charcoal in Dark) */}
            <div className="lg:col-span-6 bg-[#F6F8F5] dark:bg-[#131C17] p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#52B788]">
                  Make the switch
                </p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-medium tracking-tight text-neutral-950 dark:text-white">
                  Your commute. Your savings.
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-neutral-600 dark:text-white leading-relaxed max-w-sm">
                  See what your everyday riding could cost on electricity.
                </p>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="daily-km-slider"
                      className="text-xs sm:text-[13px] font-medium text-neutral-800 dark:text-white"
                    >
                      How far do you ride each day?
                    </label>
                    <div className="text-right shrink-0">
                      <span className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950 dark:text-white">
                        {dailyKm}
                      </span>
                      <span className="ml-1 text-xs text-neutral-500 dark:text-white">
                        km
                      </span>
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
                    className="mt-3 w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#193A2B] dark:accent-[#52B788]"
                  />

                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-neutral-500 dark:text-white">
                    <span>10 km</span>
                    <span>80 km</span>
                    <span>150 km</span>
                  </div>

                  <p className="mt-3.5 text-xs text-neutral-600 dark:text-white">
                    {monthlyKm.toLocaleString('en-IN')} km a month, riding{' '}
                    {safeDays} days.
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#E2E8DF] dark:border-white/20">
                  <button
                    type="button"
                    onClick={() => setShowAssumptions((prev) => !prev)}
                    aria-expanded={showAssumptions}
                    className="w-full flex items-center justify-between text-xs sm:text-[13px] font-medium text-neutral-900 dark:text-white hover:text-[#52B788] dark:hover:text-[#52B788] transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-neutral-600 dark:text-white" />
                      <span>Adjust your assumptions</span>
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 dark:text-white transition-transform duration-200 ${
                        showAssumptions ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showAssumptions && (
                    <div className="mt-4 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700 dark:text-white">
                            Riding days per month
                          </label>
                          <div className="mt-1 flex items-center justify-between rounded-lg border border-[#DCE4D8] dark:border-white/20 bg-white dark:bg-neutral-900 px-2.5 py-1.5">
                            <input
                              type="number"
                              min={1}
                              max={31}
                              value={ridingDays}
                              onChange={(e) =>
                                setRidingDays(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 dark:text-white bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-500 dark:text-white shrink-0">
                              days
                            </span>
                          </div>
                          <span className="mt-0.5 block text-[10px] text-neutral-500 dark:text-white">
                            1–31 days
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700 dark:text-white">
                            Petrol price
                          </label>
                          <div className="mt-1 flex items-center justify-between rounded-lg border border-[#DCE4D8] dark:border-white/20 bg-white dark:bg-neutral-900 px-2.5 py-1.5">
                            <input
                              type="number"
                              min={1}
                              max={250}
                              value={petrolPrice}
                              onChange={(e) =>
                                setPetrolPrice(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 dark:text-white bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-500 dark:text-white shrink-0">
                              ₹/L
                            </span>
                          </div>
                          <span className="mt-0.5 block text-[10px] text-neutral-500 dark:text-white">
                            1–250 ₹/L
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700 dark:text-white">
                            Petrol vehicle mileage
                          </label>
                          <div className="mt-1 flex items-center justify-between rounded-lg border border-[#DCE4D8] dark:border-white/20 bg-white dark:bg-neutral-900 px-2.5 py-1.5">
                            <input
                              type="number"
                              min={5}
                              max={120}
                              value={petrolMileage}
                              onChange={(e) =>
                                setPetrolMileage(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 dark:text-white bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-500 dark:text-white shrink-0">
                              km/L
                            </span>
                          </div>
                          <span className="mt-0.5 block text-[10px] text-neutral-500 dark:text-white">
                            5–120 km/L
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-neutral-700 dark:text-white">
                            Electricity tariff
                          </label>
                          <div className="mt-1 flex items-center justify-between rounded-lg border border-[#DCE4D8] dark:border-white/20 bg-white dark:bg-neutral-900 px-2.5 py-1.5">
                            <input
                              type="number"
                              min={0}
                              max={50}
                              step="0.5"
                              value={electricityTariff}
                              onChange={(e) =>
                                setElectricityTariff(Number(e.target.value))
                              }
                              className="w-full text-xs font-medium text-neutral-950 dark:text-white bg-transparent focus:outline-none"
                            />
                            <span className="text-[11px] text-neutral-500 dark:text-white shrink-0">
                              ₹/kWh
                            </span>
                          </div>
                          <span className="mt-0.5 block text-[10px] text-neutral-500 dark:text-white">
                            0–50 ₹/kWh
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-neutral-700 dark:text-white">
                          EV energy from the wall
                        </label>
                        <div className="mt-1 flex items-center justify-between rounded-lg border border-[#DCE4D8] dark:border-white/20 bg-white dark:bg-neutral-900 px-2.5 py-1.5">
                          <input
                            type="number"
                            min={1}
                            max={20}
                            step="0.5"
                            value={evConsumption}
                            onChange={(e) =>
                              setEvConsumption(Number(e.target.value))
                            }
                            className="w-full text-xs font-medium text-neutral-950 dark:text-white bg-transparent focus:outline-none"
                          />
                          <span className="text-[11px] text-neutral-500 dark:text-white shrink-0">
                            kWh/100 km
                          </span>
                        </div>
                        <span className="mt-0.5 block text-[10px] text-neutral-500 dark:text-white">
                          Include charging losses. Use the figure for your
                          vehicle and riding conditions.
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={resetAssumptions}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-600 dark:text-white underline underline-offset-4 hover:text-[#52B788] dark:hover:text-[#52B788] cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset assumptions</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8DF] dark:border-white/20 flex items-start gap-2 text-[10px] sm:text-[11px] text-neutral-500 dark:text-white leading-relaxed">
                <Info className="w-3.5 h-3.5 text-neutral-500 dark:text-white shrink-0 mt-0.5" />
                <p>
                  Illustrative energy costs, not a vehicle range claim. All
                  assumptions are editable. Maintenance, purchase price,
                  finance, insurance and incentives are excluded.
                </p>
              </div>
            </div>

            {/* RIGHT PANEL (Forest Green) */}
            <div className="lg:col-span-6 bg-[#173628] dark:bg-[#152D22] dark:border-l dark:border-white/20 text-white p-5 sm:p-6 lg:p-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full border border-[#52B788]/50 bg-[#1F4532] text-[#52B788] inline-flex items-center justify-center">
                    <Zap className="w-3 h-3" />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white">
                    Everyday electric
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-[13px] text-white">
                  Estimated energy savings per year
                </p>

                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-medium tracking-tight text-white leading-none">
                    ₹{yearlySavings.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-white">/ year</span>
                </div>

                <p className="mt-2 text-xs sm:text-[13px] text-[#52B788]">
                  ₹{Math.round(monthlySavings).toLocaleString('en-IN')} more in
                  your pocket each month.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-white">
                        <Fuel className="w-3.5 h-3.5 text-white" />
                        <span>Petrol vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹{Math.round(monthlyPetrolCost).toLocaleString('en-IN')}{' '}
                        <span className="font-normal text-white">/mo</span>
                      </span>
                    </div>
                    <div className="mt-1.5 w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        style={{ width: `${petrolBarPct}%` }}
                        className="h-full rounded-full bg-[#C4CEC8] transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 text-white">
                        <Zap className="w-3.5 h-3.5 text-[#52B788]" />
                        <span>Electric vehicle</span>
                      </span>
                      <span className="font-semibold text-white">
                        ₹
                        {Math.round(monthlyElectricCost).toLocaleString('en-IN')}{' '}
                        <span className="font-normal text-white">/mo</span>
                      </span>
                    </div>
                    <div className="mt-1.5 w-full h-1.5 rounded-full bg-white/15 overflow-hidden">
                      <div
                        style={{ width: `${electricBarPct}%` }}
                        className="h-full rounded-full bg-[#52B788] transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[11px] text-white">
                      Petrol energy cost
                    </p>
                    <p className="mt-1 text-xl sm:text-2xl font-medium text-white">
                      ₹{petrolCostPerKm.toFixed(2)}
                      <span className="ml-1 text-xs font-normal text-white">
                        /km
                      </span>
                    </p>
                  </div>

                  <div className="pl-4 border-l border-white/15">
                    <p className="text-[11px] text-white">
                      Electric energy cost
                    </p>
                    <p className="mt-1 text-xl sm:text-2xl font-medium text-white">
                      ₹{electricCostPerKm.toFixed(2)}
                      <span className="ml-1 text-xs font-normal text-white">
                        /km
                      </span>
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[10px] sm:text-[11px] text-white leading-relaxed">
                  Based on your inputs. Actual costs depend on your tariff,
                  vehicle, load and riding conditions.
                </p>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>

      <OwnershipConfidence />
      <TestRideBanner />
      <CompareDock
        selected={compareDockItems}
        max={3}
        onRemove={toggleCompare}
        onClear={() => setCompareList([])}
      />w

      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        defaultModel={active.name}
        mode="test-ride"
      />
    </div>
  );
}