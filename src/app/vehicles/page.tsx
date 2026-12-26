'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ImagePlus } from 'lucide-react';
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
    glow: 'radial-gradient(circle at 50% 52%, rgba(122,197,232,0.45) 0%, rgba(234,244,249,0) 68%)',
  },
  {
    id: 'glacier-blue',
    label: 'Glacier Blue',
    swatch: '#A9C8E4',
    image: '/images/vehicles/flio-neo/shades/glacier-blue.png',
    stageBg: '#EEF2F7',
    glow: 'radial-gradient(circle at 50% 52%, rgba(169,200,228,0.48) 0%, rgba(238,242,247,0) 68%)',
  },
  {
    id: 'glossy-charcoal',
    label: 'Glossy Charcoal',
    swatch: '#161F2D',
    image: '/images/vehicles/flio-neo/shades/glossy-charcoal.png',
    stageBg: '#101820',
    glow: 'radial-gradient(circle at 50% 52%, rgba(56,92,128,0.42) 0%, rgba(16,24,32,0) 68%)',
    isDark: true,
  },
  {
    id: 'white',
    label: 'White',
    swatch: '#FFFFFF',
    image: '/images/vehicles/flio-neo/shades/white.png',
    stageBg: '#F2EFE9',
    glow: 'radial-gradient(circle at 50% 52%, rgba(255,255,255,0.75) 0%, rgba(242,239,233,0) 68%)',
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

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const slideSection = slideSectionRef.current;
      if (slideSection) {
        // Desktop & Tablet: wide cinematic scroll glide
        mm.add('(min-width: 640px)', () => {
          gsap.fromTo(
            slideSection.querySelector('[data-glide-1]'),
            { x: '-36vw', y: 40, scale: 0.94, opacity: 0 },
            {
              x: '0vw',
              y: -24,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: slideSection.querySelector('[data-glide-1-wrap]'),
                start: 'top 90%',
                end: 'center 42%',
                scrub: 1.8,
              },
            }
          );

          gsap.fromTo(
            slideSection.querySelector('[data-glide-2]'),
            { x: '28vw', y: 70, opacity: 0 },
            {
              x: '2vw',
              y: -30,
              opacity: 1,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: slideSection.querySelector('[data-glide-2-wrap]'),
                start: 'top 90%',
                end: 'center 40%',
                scrub: 1.8,
              },
            }
          );
        });

        // Mobile: genuine off-screen entry matching desktop choreography
        mm.add('(max-width: 639px)', () => {
          gsap.fromTo(
            slideSection.querySelector('[data-glide-1]'),
            { x: '-42vw', y: 20, scale: 0.95, opacity: 0 },
            {
              x: '2vw',
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: slideSection.querySelector('[data-glide-1-wrap]'),
                start: 'top 92%',
                end: 'center 45%',
                scrub: 1.2,
              },
            }
          );

          gsap.fromTo(
            slideSection.querySelector('[data-glide-2]'),
            { x: '42vw', y: 28, opacity: 0 },
            {
              x: '-2vw',
              y: 0,
              opacity: 1,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: slideSection.querySelector('[data-glide-2-wrap]'),
                start: 'top 92%',
                end: 'center 45%',
                scrub: 1.2,
              },
            }
          );
        });

        // Center editorial headline
        gsap.fromTo(
          slideSection.querySelectorAll('[data-glide-copy]'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: slideSection.querySelector('[data-glide-copy-wrap]'),
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Editorial paragraph
        gsap.fromTo(
          slideSection.querySelector('[data-glide-note]'),
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: slideSection.querySelector('[data-glide-note]'),
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      root.querySelectorAll('[data-feature-card]').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, root);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 150);

    return () => {
      clearTimeout(timer);
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="w-full overflow-x-clip bg-white text-[#10232C] dark:bg-neutral-950 dark:text-white transition-colors duration-200"
    >
      {/* 1. HERO CARD (Dedicated 9:16 mobile + 16:9 desktop with feathered ocean dissolve) */}
      <section className="relative w-full h-[calc(100svh-80px)] sm:h-auto sm:aspect-[16/9] overflow-hidden bg-[#1F73A6]">
        {/* Mobile 9:16 portrait hero */}
        <Image
          src="/images/vehicles/flio-neo/hero-mobile.png"
          alt="Ozotec Flio Neo in Powder Blue"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:hidden select-none pointer-events-none"
        />

        {/* Desktop 16:9 widescreen hero */}
        <Image
          src="/images/vehicles/flio-neo/hero.png"
          alt="Ozotec Flio Neo in Powder Blue"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center hidden sm:block select-none pointer-events-none"
        />

        {/* Feathered multi-stop dissolve into #1F73A6 so there is zero hard edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-40 lg:h-48 bg-[linear-gradient(180deg,rgba(31,115,166,0)_0%,rgba(31,115,166,0.55)_52%,#1F73A6_100%)]"
        />

        {/* Hero CTAs */}
        <div className="absolute inset-x-0 bottom-0 z-10 w-full px-5 sm:px-10 lg:px-16 pb-7 sm:pb-10 flex items-center justify-center sm:justify-end gap-3">
          <Button
            type="button"
            onClick={() => setTestRideOpen(true)}
            className="h-11 px-6 text-sm font-medium rounded-full bg-[#10232C] text-white hover:bg-[#1B3A48] cursor-pointer whitespace-nowrap shadow-lg shadow-black/20"
          >
            Book Test Ride
            <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="secondary"
            className="h-11 px-6 text-sm font-medium rounded-full bg-white/95 text-[#10232C] border border-white/30 backdrop-blur-md hover:bg-white whitespace-nowrap shadow-lg shadow-black/10"
            render={<Link href="#specs" />}
          >
            Specs
          </Button>
        </div>
      </section>

      {/* 2. SCROLL-GLIDE SHOWCASE */}
      <section
        ref={slideSectionRef}
        className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#1F73A6_0%,#2E88B8_16%,#7CC4DA_32%,#DCEFF6_44%,#FFFFFF_52%,#FFFFFF_100%)] text-[#10232C]"
      >
        {/* Beat 1: Powder Blue scooter gliding in from left */}
        <div
          data-glide-1-wrap
          className="relative w-full min-h-[54vh] sm:min-h-[85vh] lg:min-h-[115vh] flex items-center justify-start px-0 sm:px-6 lg:px-10 pt-6 sm:pt-16 lg:pt-20 pb-2 sm:pb-8"
        >
          <div
            data-glide-1
            className="relative w-[96vw] sm:w-[110vw] lg:w-[100vw] h-[300px] sm:h-[640px] lg:h-[960px] will-change-transform"
          >
            <Image
              src="/images/vehicles/flio-neo/slide-1.png"
              alt="Flio Neo in Powder Blue"
              fill
              sizes="(min-width: 1024px) 100vw, 96vw"
              className="object-contain object-left sm:scale-[1.15] lg:scale-[1.25] drop-shadow-[0_24px_38px_rgba(16,35,44,0.2)]"
            />
          </div>
        </div>

        {/* Center Editorial Headline (sits right as background transitions to pure white) */}
        <div
          data-glide-copy-wrap
          className="relative z-10 w-full px-6 text-center py-10 sm:py-16"
        >
          <h2
            data-glide-copy
            className="text-[28px] sm:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.15]"
          >
            TONE ON TONE, <span className="font-normal">Pure Breeze</span>
          </h2>
          <p
            data-glide-copy
            className="mt-3 text-sm sm:text-base text-[#10232C]/70 max-w-md mx-auto leading-relaxed"
          >
            Dive into a lighter, quieter everyday commute.
          </p>
        </div>

        {/* Beat 2: White scooter gliding in from right over pure #FFFFFF (eliminates white box) */}
        <div
          data-glide-2-wrap
          className="relative w-full min-h-[54vh] sm:min-h-[85vh] lg:min-h-[115vh] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pb-16 sm:pb-28 bg-white"
        >
          <div className="relative w-full flex justify-end">
            <div
              data-glide-2
              className="relative w-[96vw] sm:w-[110vw] lg:w-[96vw] h-[300px] sm:h-[640px] lg:h-[940px] -mr-5 sm:-mr-12 will-change-transform"
            >
              <Image
                src="/images/vehicles/flio-neo/slide-2.png"
                alt="Flio Neo in White"
                fill
                sizes="(min-width: 1024px) 96vw, 96vw"
                className="object-contain object-right sm:scale-[1.15] lg:scale-[1.25] mix-blend-multiply"
              />
            </div>
          </div>

          {/* Editorial paragraph */}
          <div
            data-glide-note
            className="relative z-10 mt-6 sm:-mt-8 ml-auto max-w-md text-left"
          >
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#10232C]/75">
              The Flio Neo pairs clean coastal tones with crisp chrome accents,
              giving you an effortless look that feels calm yet flowing when
              bathed in light.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FULL-BLEED SHADES STAGE */}
      <section
        id="shades"
        style={{ backgroundColor: activeShade.stageBg }}
        className="relative w-full min-h-[540px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col lg:flex-row items-center justify-center overflow-hidden transition-colors duration-700 ease-in-out px-5 sm:px-10 lg:px-16 py-12 lg:py-0"
      >
        <div
          aria-hidden="true"
          style={{ background: activeShade.glow }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        />

        {/* Oversized architectural watermark */}
        <div
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -bottom-4 right-2 sm:top-6 sm:right-8 lg:top-8 lg:right-14 font-bold tracking-tighter text-[110px] sm:text-[190px] lg:text-[260px] leading-none transition-colors duration-700 ${
            isDarkShade ? 'text-white/[0.04]' : 'text-[#10232C]/[0.045]'
          }`}
        >
          NEO
        </div>

        {/* Shade selector */}
        <div className="relative lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-16 z-20 w-full lg:w-auto mb-6 lg:mb-0">
          <p
            className={`text-[11px] font-mono uppercase tracking-[0.22em] mb-4 lg:mb-5 text-center lg:text-left transition-colors duration-500 ${
              isDarkShade ? 'text-white/60' : 'text-[#10232C]/60'
            }`}
          >
            Colors · {activeShade.label}
          </p>

          <div
            role="radiogroup"
            aria-label="Select Flio Neo body color"
            className="flex flex-row lg:flex-col justify-center lg:justify-start items-center lg:items-start gap-5 lg:gap-4"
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
                  className="group flex items-center gap-3.5 text-left whitespace-nowrap cursor-pointer"
                >
                  <span
                    style={{ backgroundColor: shade.swatch }}
                    className={`w-7 h-7 lg:w-4 lg:h-4 rounded-full shrink-0 border transition-all duration-300 ${
                      shade.id === 'white'
                        ? 'border-black/20'
                        : 'border-white/50'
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

        {/* Scooter visual */}
        <div className="relative w-full max-w-[960px] h-[320px] sm:h-[500px] lg:h-[620px] mx-auto">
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

      {/* 4. BENTO FEATURES SECTION */}
      <section className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 bg-[#FAFAF8] dark:bg-neutral-950">
        <div className="mb-8 sm:mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#2B6E8C] dark:text-[#7AC5E8]">
            Highlights
          </p>
          <h2 className="mt-2 text-[28px] sm:text-4xl font-medium tracking-tight text-[#10232C] dark:text-white">
            Made for everyday flow.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 lg:gap-6">
            <div
              data-feature-card
              className="group relative overflow-hidden rounded-3xl sm:rounded-[28px] bg-[#E9F2F7] dark:bg-neutral-900 border border-[#10232C]/8 dark:border-white/10 min-h-[220px] sm:min-h-[340px] flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-2 text-[#10232C]/45 dark:text-white/45 px-4 text-center">
                <ImagePlus className="w-7 h-7" />
                <span className="text-xs font-mono">
                  /images/vehicles/flio-neo/features/storage.jpg
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
              <div
                data-feature-card
                className="group relative overflow-hidden rounded-3xl sm:rounded-[28px] bg-[#10232C] min-h-[220px] sm:min-h-[290px] flex items-center justify-center"
              >
                <div className="flex flex-col items-center gap-1.5 text-white/45 px-3 text-center">
                  <ImagePlus className="w-6 h-6" />
                  <span className="text-[11px] font-mono">
                    features/cluster.jpg
                  </span>
                </div>
              </div>

              <div
                data-feature-card
                className="group relative overflow-hidden rounded-3xl sm:rounded-[28px] bg-[#EFECE5] dark:bg-neutral-900 border border-[#10232C]/8 dark:border-white/10 min-h-[220px] sm:min-h-[290px] flex items-center justify-center"
              >
                <div className="flex flex-col items-center gap-1.5 text-[#10232C]/45 dark:text-white/45 px-3 text-center">
                  <ImagePlus className="w-6 h-6" />
                  <span className="text-[11px] font-mono">
                    features/brakes.jpg
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div
            data-feature-card
            className="group relative lg:col-span-5 overflow-hidden rounded-3xl sm:rounded-[28px] bg-gradient-to-b from-[#163644] via-[#1F4E63] to-[#10232C] min-h-[300px] sm:min-h-[420px] lg:min-h-full flex items-center justify-center"
          >
            <div className="flex flex-col items-center gap-2 text-white/50 px-4 text-center">
              <ImagePlus className="w-8 h-8" />
              <span className="text-xs font-mono">
                /images/vehicles/flio-neo/features/battery.jpg
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VARIANTS & SPECIFICATIONS */}
      <section
        id="specs"
        className="w-full py-16 sm:py-24 px-5 sm:px-10 lg:px-16 bg-white dark:bg-neutral-950 text-[#10232C] dark:text-white border-t border-[#10232C]/8 dark:border-white/10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-8 border-b border-[#10232C]/12 dark:border-white/15">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#2B6E8C] dark:text-[#7AC5E8]">
                Variants &amp; Specs
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-medium tracking-tight">
                Flio Neo
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select battery variant"
              className="inline-flex items-center gap-1 rounded-full bg-[#EEF5F9] dark:bg-white/10 p-1 self-start sm:self-auto"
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
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#10232C] text-white dark:bg-[#7AC5E8] dark:text-[#10232C] shadow-sm'
                        : 'text-[#10232C]/65 hover:text-[#10232C] dark:text-white/70 dark:hover:text-white'
                    }`}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-5 py-8 sm:py-10 border-b border-[#10232C]/12 dark:border-white/15">
            <div>
              <p className="text-xs text-[#10232C]/55 dark:text-white/55">
                Range
              </p>
              <p className="mt-1.5 text-xl sm:text-3xl font-semibold tracking-tight">
                {activeVariant.range}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#10232C]/55 dark:text-white/55">
                Top Speed
              </p>
              <p className="mt-1.5 text-xl sm:text-3xl font-semibold tracking-tight">
                {activeVariant.topSpeed}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#10232C]/55 dark:text-white/55">
                Charge Time
              </p>
              <p className="mt-1.5 text-xl sm:text-3xl font-semibold tracking-tight">
                {activeVariant.chargeTime}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#10232C]/55 dark:text-white/55">
                Battery
              </p>
              <p className="mt-1.5 text-lg sm:text-2xl font-semibold tracking-tight">
                {activeVariant.battery}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
            {CONSTANT_SPECS.map((spec) => (
              <div
                key={spec.label}
                className="py-4 flex items-center justify-between gap-4 border-b border-[#10232C]/10 dark:border-white/10"
              >
                <span className="text-sm text-[#10232C]/60 dark:text-white/60">
                  {spec.label}
                </span>
                <span className="text-sm font-medium text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#10232C]/50 dark:text-white/50">
              *Indicative figures. Confirm final specs and pricing with your
              nearest Ozotec dealer.
            </p>
            <Button
              type="button"
              onClick={() => setTestRideOpen(true)}
              className="h-11 px-6 rounded-full bg-[#10232C] text-white hover:bg-[#1B3A48] dark:bg-[#7AC5E8] dark:text-[#10232C] dark:hover:bg-[#9AD4EF] shrink-0 cursor-pointer self-start sm:self-auto"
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