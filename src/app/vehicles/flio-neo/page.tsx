'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BatteryCharging,
  Check,
  Clock,
  Gauge,
  Luggage,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/shell/ui/button';
import TestRideModal from '@/components/test-ride/TestRideModal';

gsap.registerPlugin(ScrollTrigger);

interface Shade {
  id: string;
  label: string;
  swatch: string;
  image: string;
  stageBg: string;
  glow: string;
  isDark?: boolean;
}

interface FeatureItem {
  id: string;
  eyebrow: string;
  title: string;
  points: string[];
  icon: 'storage' | 'battery' | 'controls';
}

interface VariantSpec {
  id: string;
  label: string;
  battery: string;
  range: string;
  chargeTime: string;
  topSpeed: string;
}

const SHADES: Shade[] = [
  {
    id: 'powder-blue',
    label: 'Powder Blue',
    swatch: '#7AC5E8',
    image: '/images/vehicles/flio-neo/shades/powder-blue.png',
    stageBg: '#EAF4F9',
    glow: 'radial-gradient(circle at 50% 50%, rgba(122,197,232,0.45) 0%, rgba(234,244,249,0) 68%)',
  },
  {
    id: 'glacier-blue',
    label: 'Glacier Blue',
    swatch: '#A9C8E4',
    image: '/images/vehicles/flio-neo/shades/glacier-blue.png',
    stageBg: '#EEF2F7',
    glow: 'radial-gradient(circle at 50% 50%, rgba(169,200,228,0.48) 0%, rgba(238,242,247,0) 68%)',
  },
  {
    id: 'glossy-charcoal',
    label: 'Glossy Charcoal',
    swatch: '#161F2D',
    image: '/images/vehicles/flio-neo/shades/glossy-charcoal.png',
    stageBg: '#101820',
    glow: 'radial-gradient(circle at 50% 50%, rgba(56,92,128,0.42) 0%, rgba(16,24,32,0) 68%)',
    isDark: true,
  },
  {
    id: 'white',
    label: 'White',
    swatch: '#FFFFFF',
    image: '/images/vehicles/flio-neo/shades/white.png',
    stageBg: '#E8E4DA',
    glow: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.65) 0%, rgba(232,228,218,0) 68%)',
  },
];

const FEATURES: FeatureItem[] = [
  {
    id: 'storage',
    eyebrow: 'Storage',
    title: 'Room for your daily essentials.',
    points: ['22 L under-seat storage*', 'Flat floorboard', 'Front utility hook'],
    icon: 'storage',
  },
  {
    id: 'battery',
    eyebrow: 'Charging',
    title: 'Charge anywhere at home.',
    points: ['Removable lithium-ion option', '5A wall socket ready', 'Minimal upkeep'],
    icon: 'battery',
  },
  {
    id: 'controls',
    eyebrow: 'Controls',
    title: 'Light, quiet, easy to park.',
    points: ['Eco, Standard & Sport modes', 'Reverse assist', 'Digital cluster'],
    icon: 'controls',
  },
];

const VARIANTS: VariantSpec[] = [
  {
    id: '1kwh',
    label: '1 kWh',
    battery: '1.0 kWh Lithium-ion',
    range: '40–50 km*',
    chargeTime: '3–4 hrs',
    topSpeed: '25 km/h*',
  },
  {
    id: '2kwh',
    label: '2 kWh',
    battery: '2.0 kWh Lithium-ion',
    range: '70–80 km*',
    chargeTime: '4–5 hrs',
    topSpeed: '25 / 45 km/h*',
  },
  {
    id: '3kwh',
    label: '3 kWh',
    battery: '3.0 kWh Lithium-ion',
    range: '100–120 km*',
    chargeTime: '5–6 hrs',
    topSpeed: '45 km/h*',
  },
];

const CONSTANT_SPECS = [
  { label: 'Under-seat storage', value: '22 L*' },
  { label: 'Braking', value: 'Front disc / rear drum*' },
  { label: 'Ride modes', value: 'Eco / Standard / Sport / Reverse' },
  { label: 'Tyres', value: 'Tubeless' },
  { label: 'Charging', value: 'Standard home socket' },
];

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  if (icon === 'storage') return <Luggage className="w-5 h-5" />;
  if (icon === 'battery') return <BatteryCharging className="w-5 h-5" />;
  return <SlidersHorizontal className="w-5 h-5" />;
}

export default function FlioNeoPage() {
  const [activeShadeId, setActiveShadeId] = useState(SHADES[0].id);
  const [activeVariantId, setActiveVariantId] = useState(VARIANTS[1].id);
  const [testRideOpen, setTestRideOpen] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const slideSectionRef = useRef<HTMLElement>(null);

  const activeShade =
    SHADES.find((s) => s.id === activeShadeId) ?? SHADES[0];
  const activeVariant =
    VARIANTS.find((v) => v.id === activeVariantId) ?? VARIANTS[1];
  const isDarkShade = Boolean(activeShade.isDark);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const slideSection = slideSectionRef.current;
      if (slideSection) {
        gsap.fromTo(
          slideSection.querySelector('[data-slide-scooter]'),
          { x: 160, opacity: 0, scale: 0.95 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slideSection,
              start: 'top 80%',
              end: 'center 52%',
              scrub: 1,
            },
          }
        );

        gsap.fromTo(
          slideSection.querySelectorAll('[data-slide-copy]'),
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: slideSection,
              start: 'top 72%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      root.querySelectorAll('[data-feature-card]').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 82%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="w-full overflow-x-clip bg-[#FAFAF8] text-[#10232C] dark:bg-neutral-950 dark:text-white transition-colors duration-200"
    >
      {/* 1. HERO CARD */}
      <section className="relative w-full overflow-hidden bg-[#DCEAF2]">
        <Image
          src="/images/vehicles/flio-neo/hero.png"
          alt="Ozotec Flio Neo in Powder Blue"
          width={1920}
          height={1080}
          priority
          sizes="100vw"
          className="w-full h-auto block"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-40 bg-gradient-to-t from-[#DCEAF2] via-[#DCEAF2]/60 to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 z-10 w-full px-6 sm:px-10 lg:px-16 pb-6 sm:pb-10 flex items-end justify-end gap-3">
          <Button
            type="button"
            onClick={() => setTestRideOpen(true)}
            className="h-11 px-6 rounded-full bg-[#10232C] text-white hover:bg-[#1B3A48] cursor-pointer"
          >
            Book Test Ride
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="secondary"
            className="h-11 px-6 rounded-full bg-white/75 text-[#10232C] border border-[#10232C]/15 backdrop-blur-md hover:bg-white"
            render={<Link href="#specs" />}
          >
            Specs
          </Button>
        </div>
      </section>

      {/* 2. SLIDE-IN SCOOTER + TEXT */}
      <section
        ref={slideSectionRef}
        className="relative w-full min-h-[65vh] bg-[#F6F2EB] dark:bg-[#0D161C] flex items-center py-16 px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-1/2 -translate-y-1/2 w-[500px] h-[340px] lg:w-[720px] lg:h-[440px] rounded-full bg-[#DCEAF2]/80 dark:bg-[#7AC5E8]/10 blur-sm"
        />

        <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-5">
            <h2
              data-slide-copy
              className="text-4xl sm:text-5xl font-medium tracking-tight leading-[1.08]"
            >
              Built for breezy everyday rides.
            </h2>
            <p
              data-slide-copy
              className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-white/75 max-w-sm"
            >
              Compact, silent, and effortless from your very first ride.
            </p>
          </div>

          <div
            data-slide-scooter
            className="lg:col-span-7 relative h-[280px] sm:h-[380px] lg:h-[460px] w-full"
          >
            <Image
              src="/images/vehicles/flio-neo/shades/powder-blue.png"
              alt="Flio Neo in Powder Blue"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-contain object-bottom mix-blend-multiply dark:mix-blend-normal"
            />
          </div>
        </div>
      </section>

      {/* 3. SHADES SECTION (Centered scooter, dots only on mobile) */}
      <section
        id="shades"
        style={{ backgroundColor: activeShade.stageBg }}
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center justify-center overflow-hidden transition-colors duration-700 ease-in-out"
      >
        {/* Ambient glow behind the scooter */}
        <div
          aria-hidden="true"
          style={{ background: activeShade.glow }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        />

        {/* Subtle watermark — Top Right */}
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none absolute top-4 right-4 sm:top-6 sm:right-8 lg:top-8 lg:right-14 font-bold tracking-tighter text-[120px] sm:text-[180px] lg:text-[260px] leading-none transition-colors duration-700 ${
            isDarkShade ? 'text-white/[0.04]' : 'text-[#10232C]/[0.04]'
          }`}
        >
          NEO
        </div>

        {/* Color Selector (Dots only on mobile, full list on desktop) */}
        <div className="absolute top-6 inset-x-6 lg:inset-x-auto lg:top-1/2 lg:-translate-y-1/2 lg:left-16 z-20">
          <p
            className={`text-[11px] font-mono uppercase tracking-[0.2em] mb-3 lg:mb-5 text-center lg:text-left transition-colors duration-500 ${
              isDarkShade ? 'text-white/60' : 'text-[#10232C]/60'
            }`}
          >
            Colors
          </p>

          <div
            role="radiogroup"
            aria-label="Select Flio Neo body color"
            className="flex flex-row lg:flex-col justify-center lg:justify-start items-center lg:items-start gap-5 lg:gap-4 px-2 py-2"
          >
            {SHADES.map((shade) => {
              const isActive = shade.id === activeShadeId;
              return (
                <button
                  key={shade.id}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  aria-label={shade.label}
                  title={shade.label}
                  onClick={() => setActiveShadeId(shade.id)}
                  className="group flex items-center gap-3 text-left whitespace-nowrap cursor-pointer"
                >
                  <span
                    style={{ backgroundColor: shade.swatch }}
                    className={`w-6 h-6 lg:w-4 lg:h-4 rounded-full shrink-0 border transition-all duration-300 ${
                      shade.id === 'white'
                        ? 'border-black/20'
                        : 'border-white/40'
                    } ${
                      isActive
                        ? `scale-125 ring-2 ring-offset-2 ${
                            isDarkShade
                              ? 'ring-white ring-offset-[#101820]'
                              : 'ring-[#10232C] ring-offset-transparent'
                          }`
                        : 'opacity-75 group-hover:opacity-100'
                    }`}
                  />
                  <span
                    className={`hidden lg:block uppercase tracking-[0.04em] leading-none transition-all duration-300 text-[28px] font-medium ${
                      isActive
                        ? isDarkShade
                          ? 'text-white'
                          : 'text-[#10232C]'
                        : isDarkShade
                          ? 'text-white/30 group-hover:text-white/65'
                          : 'text-[#10232C]/25 group-hover:text-[#10232C]/60'
                    }`}
                  >
                    {shade.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered Scooter Stage */}
        <div className="relative w-full max-w-[960px] h-[400px] sm:h-[520px] lg:h-[620px] mx-auto mt-20 lg:mt-0">
          {SHADES.map((shade, idx) => {
            const isActive = shade.id === activeShadeId;
            return (
              <Image
                key={shade.id}
                src={shade.image}
                alt={`Flio Neo in ${shade.label}`}
                fill
                priority={idx === 0}
                aria-hidden={!isActive}
                sizes="(min-width: 1024px) 960px, 100vw"
                className={`object-contain object-center transition-[opacity,transform] duration-500 ease-in-out ${
                  shade.isDark ? '' : 'mix-blend-multiply'
                } ${
                  isActive
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-[0.985] pointer-events-none'
                }`}
              />
            );
          })}
        </div>
      </section>

      {/* 4. FEATURES (Text cards, no external image files required) */}
      <section className="w-full py-16 sm:py-24 px-6 sm:px-10 lg:px-16 bg-white dark:bg-neutral-950">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((feature) => (
            <div
              key={feature.id}
              data-feature-card
              className="rounded-3xl bg-[#F6F9FB] dark:bg-neutral-900 border border-[#10232C]/8 dark:border-white/10 p-7 sm:p-8 flex flex-col"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#DCEAF2] dark:bg-[#7AC5E8]/15 text-[#2B6E8C] dark:text-[#7AC5E8] inline-flex items-center justify-center mb-6">
                <FeatureIcon icon={feature.icon} />
              </div>

              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#2B6E8C] dark:text-[#7AC5E8]">
                {feature.eyebrow}
              </p>
              <h3 className="mt-2 text-2xl sm:text-[26px] font-medium tracking-tight leading-[1.16]">
                {feature.title}
              </h3>

              <ul className="mt-6 space-y-2.5">
                {feature.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#10232C] dark:text-white/90"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#DCEAF2] dark:bg-[#7AC5E8]/20 text-[#2B6E8C] dark:text-[#7AC5E8] inline-flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SPECS WITH VARIANTS */}
      <section
        id="specs"
        className="w-full py-16 sm:py-24 px-6 sm:px-10 lg:px-16 bg-[#10232C] text-white"
      >
        <div className="w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7AC5E8]">
                Specs
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight">
                Flio Neo · {activeVariant.label}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select battery variant"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 p-1 self-start md:self-auto"
            >
              {VARIANTS.map((variant) => {
                const isSelected = variant.id === activeVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveVariantId(variant.id)}
                    className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#7AC5E8] text-[#10232C]'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 rounded-2xl overflow-hidden border border-white/15">
            <div className="bg-[#132A35] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs text-white/65">
                <Zap className="w-3.5 h-3.5 text-[#7AC5E8]" />
                Range
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold">
                {activeVariant.range}
              </p>
            </div>
            <div className="bg-[#132A35] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs text-white/65">
                <BatteryCharging className="w-3.5 h-3.5 text-[#7AC5E8]" />
                Battery
              </p>
              <p className="mt-2 text-xl sm:text-2xl font-semibold">
                {activeVariant.battery}
              </p>
            </div>
            <div className="bg-[#132A35] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs text-white/65">
                <Gauge className="w-3.5 h-3.5 text-[#7AC5E8]" />
                Top Speed
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold">
                {activeVariant.topSpeed}
              </p>
            </div>
            <div className="bg-[#132A35] p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-xs text-white/65">
                <Clock className="w-3.5 h-3.5 text-[#7AC5E8]" />
                Charge Time
              </p>
              <p className="mt-2 text-2xl sm:text-3xl font-semibold">
                {activeVariant.chargeTime}
              </p>
            </div>
          </div>

          <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {CONSTANT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
              >
                <span className="text-sm text-white/65">{spec.label}</span>
                <span className="text-sm sm:text-base font-medium text-white">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-white/55">
              *Indicative figures. Confirm final specs and pricing with your
              nearest Ozotec dealer.
            </p>
            <Button
              type="button"
              onClick={() => setTestRideOpen(true)}
              className="h-11 px-6 rounded-full bg-[#7AC5E8] text-[#10232C] hover:bg-[#9AD4EF] shrink-0 cursor-pointer"
            >
              Book Test Ride
            </Button>
          </div>
        </div>
      </section>

      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        defaultModel="Flio Neo"
        mode="test-ride"
      />
    </div>
  );
}