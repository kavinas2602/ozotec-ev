'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/shell/ui/button';
import TestRideModal from '@/components/test-ride/TestRideModal';
import SplitText from '@/components/reactbits/SplitText';
import FlioNeoFeatures from './components/Features';
import FlioNeoSpecs from './components/SpecsSheet';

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

    const ctx = gsap.context(() => {
      const slideSection = slideSectionRef.current;
      if (slideSection) {
        // slide-1 glides from left -> center; slide-2 glides from right -> center
        [
          { n: 1, from: -65 },
          { n: 2, from: 65 },
        ].forEach(({ n, from }) => {
          const wrap = slideSection.querySelector(`[data-glide-${n}-wrap]`);
          const target = slideSection.querySelector(`[data-glide-${n}]`);
          if (!wrap || !target) return;

          gsap.fromTo(
            target,
            { xPercent: from, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 92%',
                end: 'center center',
                scrub: 1,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        // Center copy eyebrow & subtitle: gentle rise + fade
        gsap.fromTo(
          slideSection.querySelectorAll('[data-glide-copy]'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.12,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: slideSection.querySelector('[data-glide-copy-wrap]'),
              start: 'top 88%',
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
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: slideSection.querySelector('[data-glide-note]'),
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, root);

    const timer = setTimeout(() => ScrollTrigger.refresh(), 200);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="w-full overflow-x-clip bg-[#FAFAF8] text-[#10232C] dark:bg-neutral-950 dark:text-white transition-colors duration-200"
    >
      {/* 1. HERO SECTION */}
      <section className="relative flex min-h-[calc(100svh-80px)] w-full flex-col justify-between overflow-hidden bg-[#1F73A6] sm:min-h-[680px] lg:h-[calc(100dvh-80px)] lg:min-h-[660px] lg:max-h-[920px]">
        {/* Layer 1: Full-bleed beach background */}
        <Image
          src="/images/vehicles/flio-neo/hero-bg.png"
          alt="Coastal beach backdrop"
          fill
          priority
          sizes="100vw"
          className="pointer-events-none select-none object-cover object-[center_72%]"
        />

        {/* Subtle sky gradient for crisp text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#176291]/40 via-[#1F73A6]/10 to-transparent"
        />

        {/* Layer 2: Upper sky headline — clear of the scooter and surfboards */}
        <div className="relative z-10 flex flex-col items-center px-4 pt-8 text-center sm:pt-12 lg:pt-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#10232C]/15 px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.26em] text-white backdrop-blur-md sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7AC5E8]" />
            Coastal Edition · Electric
          </span>

          <h1 className="mt-3 whitespace-nowrap font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#FDF9EE] drop-shadow-[0_10px_30px_rgba(16,35,44,0.22)] text-[clamp(3.25rem,13vw,9.5rem)] select-none">
            Flio Neo
          </h1>

          <p className="mt-2.5 max-w-md text-xs font-medium tracking-[0.02em] text-white/95 drop-shadow-[0_2px_10px_rgba(16,35,44,0.3)] sm:text-sm lg:text-[15px]">
            Clean coastal tones. Effortless everyday range.
          </p>
        </div>

        {/* Layer 3: Grounded scooter anchored on the sand */}
        <div className="relative z-20 mx-auto -mt-4 flex w-[min(86vw,380px)] justify-center pb-[118px] sm:-mt-8 sm:w-[min(56vw,470px)] sm:pb-[88px] lg:-mt-12 lg:w-[min(39vw,500px)] lg:pb-[74px]">
          <div className="relative w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-[12%] right-[12%] -z-10 h-5 rounded-[100%] bg-[#10232C]/40 blur-md sm:-bottom-2 sm:h-7"
            />
            <Image
              src="/images/vehicles/flio-neo/hero-scooter.png"
              alt="Ozotec Flio Neo in Powder Blue"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 639px) 86vw, (max-width: 1023px) 56vw, 500px"
              className="pointer-events-none h-auto w-full select-none drop-shadow-[0_22px_36px_rgba(16,35,44,0.18)]"
            />
          </div>
        </div>

        {/* Tighter bottom fade into Section 2 (#5BA9D0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#5BA9D0] via-[#5BA9D0]/70 to-transparent sm:h-32"
        />

        {/* Layer 4: Balanced bottom action bar */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex w-full flex-col items-center justify-between gap-3 px-5 pb-5 sm:flex-row sm:px-10 sm:pb-6 lg:px-16">
          {/* Quick specs pill (hidden on narrow mobile to keep it airy) */}
          <div className="hidden items-center gap-5 rounded-full border border-white/25 bg-[#10232C]/20 px-5 py-2.5 text-white backdrop-blur-md sm:flex">
            <div className="leading-none">
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
                Range
              </p>
              <p className="mt-1 text-sm font-semibold">Up to 120 km*</p>
            </div>
            <div className="h-6 w-px bg-white/25" />
            <div className="leading-none">
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
                Storage
              </p>
              <p className="mt-1 text-sm font-semibold">22 L*</p>
            </div>
            <div className="h-6 w-px bg-white/25" />
            <div className="leading-none">
              <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/70">
                Modes
              </p>
              <p className="mt-1 text-sm font-semibold">4 Ride Modes</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:justify-end">
            <Button
              type="button"
              onClick={() => setTestRideOpen(true)}
              className="h-11 flex-1 cursor-pointer whitespace-nowrap rounded-full bg-[#10232C] px-6 text-sm text-white shadow-lg shadow-black/20 hover:bg-[#1B3A48] sm:flex-none"
            >
              Book Test Ride
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              className="h-11 flex-1 whitespace-nowrap rounded-full border border-white/30 bg-white/95 px-6 text-sm text-[#10232C] shadow-lg shadow-black/10 backdrop-blur-md hover:bg-white sm:flex-none"
              render={<Link href="#specs" />}
            >
              Specs
            </Button>
          </div>
        </div>
      </section>

      {/* 2. SCROLL-GLIDE SHOWCASE */}
      <section
        ref={slideSectionRef}
        className="relative w-full overflow-hidden bg-[linear-gradient(180deg,#5BA9D0_0%,#8DCBE8_20%,#C8E7F6_42%,#EEF7FC_66%,#FFFFFF_86%,#FFFFFF_100%)] text-[#10232C]"
      >
        {/* Beat 1: HUGE blue scooter tucked into the LEFT edge */}
        <div
          data-glide-1-wrap
          className="flex w-full justify-start pt-6 sm:pt-10"
        >
          <div
            data-glide-1
            className="w-[120vw] sm:w-[96vw] lg:w-[82vw] max-w-none -ml-[18vw] sm:-ml-[16vw] lg:-ml-[14vw] will-change-transform"
          >
            <Image
              src="/images/vehicles/flio-neo/slide-1.png"
              alt="Flio Neo in Powder Blue"
              width={1602}
              height={1313}
              sizes="(max-width: 639px) 120vw, (max-width: 1023px) 96vw, 82vw"
              className="h-auto w-full object-contain drop-shadow-[0_24px_40px_rgba(16,35,44,0.16)]"
            />
          </div>
        </div>

        {/* Center Headline */}
        <div
          data-glide-copy-wrap
          className="relative z-20 flex w-full flex-col items-center px-6 py-10 text-center sm:py-16"
        >
          <p
            data-glide-copy
            className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4A89B0]"
          >
            Coastal Edition
          </p>

          <SplitText
            text="TONE ON TONE"
            className="mt-2 font-oswald text-5xl font-bold uppercase leading-none tracking-[0.02em] text-[#1D232A] sm:text-7xl lg:text-8xl"
            delay={40}
            duration={0.6}
            ease="power3.out"
            threshold={0.15}
          />

          <p
            data-glide-copy
            className="mt-4 max-w-md text-sm font-medium tracking-[0.01em] text-[#10232C]/65 sm:text-base"
          >
            Pure breeze — dive into a lighter, quieter everyday commute.
          </p>
        </div>

        {/* Beat 2: HUGE white scooter tucked into the RIGHT edge */}
        <div
          data-glide-2-wrap
          className="relative w-full pb-16 sm:pb-24"
        >
          <div className="flex w-full justify-end">
            <div
              data-glide-2
              className="w-[120vw] sm:w-[96vw] lg:w-[82vw] max-w-none -mr-[18vw] sm:-mr-[16vw] lg:-mr-[14vw] will-change-transform"
            >
              <Image
                src="/images/vehicles/flio-neo/slide-2.png"
                alt="Flio Neo in White"
                width={1356}
                height={1233}
                sizes="(max-width: 639px) 120vw, (max-width: 1023px) 96vw, 82vw"
                className="h-auto w-full object-contain drop-shadow-[0_28px_48px_rgba(16,35,44,0.14)]"
              />
            </div>
          </div>

          {/* Editorial pull-quote */}
          <div
            data-glide-note
            className="relative z-10 mt-10 sm:mt-16 mx-auto max-w-2xl px-6 text-center"
          >
            <div className="mx-auto mb-5 h-px w-12 bg-[#10232C]/25" />
            <p className="text-lg sm:text-2xl lg:text-[26px] leading-[1.45] tracking-[-0.02em] font-light text-[#10232C]/80">
              The Flio Neo pairs{' '}
              <span className="font-semibold text-[#10232C]">
                clean coastal tones
              </span>{' '}
              with{' '}
              <span className="font-serif italic text-[#1B5370]">
                crisp chrome accents
              </span>
              , giving you an effortless look that feels calm yet flowing when
              bathed in light.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SHADES SECTION */}
      <section
        id="shades"
        style={{ backgroundColor: activeShade.stageBg }}
        className="relative w-full min-h-[480px] sm:min-h-[600px] lg:min-h-[660px] flex items-center justify-center overflow-hidden transition-colors duration-700 ease-in-out px-4"
      >
        <div
          aria-hidden="true"
          style={{ background: activeShade.glow }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        />

        <div
          aria-hidden="true"
          className={`pointer-events-none select-none absolute top-4 right-4 sm:top-6 sm:right-8 lg:top-8 lg:right-14 font-bold tracking-tighter text-[96px] sm:text-[180px] lg:text-[260px] leading-none transition-colors duration-700 ${
            isDarkShade ? 'text-white/[0.04]' : 'text-[#10232C]/[0.04]'
          }`}
        >
          NEO
        </div>

        <div className="absolute top-6 inset-x-4 lg:inset-x-auto lg:top-1/2 lg:-translate-y-1/2 lg:left-16 z-20">
          <p
            className={`text-[11px] font-mono uppercase tracking-[0.2em] mb-3 lg:mb-5 text-center lg:text-left transition-colors duration-500 ${
              isDarkShade ? 'text-white/60' : 'text-[#10232C]/60'
            }`}
          >
            Colors · {activeShade.label}
          </p>

          <div
            role="radiogroup"
            aria-label="Select Flio Neo body color"
            className="flex flex-row lg:flex-col justify-center lg:justify-start items-center lg:items-start gap-4 sm:gap-5 lg:gap-4 px-2 py-2"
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

        <div className="relative w-full max-w-[960px] h-[300px] sm:h-[500px] lg:h-[620px] mx-auto mt-20 lg:mt-0">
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

      {/* 4. FEATURES CHAPTERS — AnimatedContent + SplitText */}
      <FlioNeoFeatures />

      {/* 5. SPECIFICATIONS SHEET */}
      <FlioNeoSpecs onBookTestRide={() => setTestRideOpen(true)} />

      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        defaultModel="Flio Neo"
        mode="test-ride"
      />
    </div>
  );
}