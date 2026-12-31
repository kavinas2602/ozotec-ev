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

function BeachDoodles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden text-white/85"
    >
      {/* Starburst — top left */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute left-[7%] top-[10%] h-9 w-9 -rotate-12 sm:left-[12%] sm:top-[14%] sm:h-11 sm:w-11 lg:left-[26%] lg:top-[11%]"
      >
        <path d="M32 6 L36 22 L52 14 L41 28 L58 34 L41 38 L46 56 L32 43 L18 54 L23 37 L6 31 L22 25 L16 9 L28 21 Z" />
      </svg>

      {/* Beach ball — top right */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute right-[7%] top-[12%] h-12 w-12 rotate-12 sm:right-[11%] sm:top-[14%] sm:h-14 sm:w-14 lg:right-[24%] lg:top-[10%]"
      >
        <circle cx="32" cy="32" r="23" />
        <path d="M32 9 C21 20 21 44 32 55" />
        <path d="M32 9 C43 20 43 44 32 55" />
        <path d="M11 25 C22 29 42 29 53 25" />
        <path d="M11 39 C22 35 42 35 53 39" />
        <circle cx="32" cy="32" r="3.5" fill="currentColor" />
      </svg>

      {/* Surfboard — mid left */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute left-[6%] top-[39%] h-14 w-14 -rotate-[22deg] sm:left-[7%] sm:top-[38%] sm:h-16 sm:w-16 lg:left-[24%] lg:top-[31%]"
      >
        <path d="M32 6 C46 18 46 44 32 58 C18 44 18 18 32 6 Z" />
        <path d="M32 10 V54" />
        <path d="M22 34 H42" />
        <path d="M24 42 H40" />
      </svg>

      {/* 5-point hand-drawn star — right of headline */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute right-[10%] top-[27%] h-8 w-8 rotate-[18deg] sm:right-[22%] sm:top-[28%] sm:h-9 sm:w-9 lg:right-[28%] lg:top-[29%]"
      >
        <path d="M24 5 L29.5 17.5 L43 19 L32.5 28 L35.5 41.5 L24 34.5 L12.5 41.5 L15.5 28 L5 19 L18.5 17.5 Z" />
      </svg>

      {/* Swirly breeze arrow — lower right sky */}
      <svg
        viewBox="0 0 64 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute right-[8%] top-[44%] h-9 w-12 rotate-6 sm:right-[10%] sm:top-[42%] sm:h-10 sm:w-14 lg:right-[29%] lg:top-[38%]"
      >
        <path d="M6 34 C16 34 20 14 32 14 C41 14 41 26 34 26 C27 26 29 10 42 10 C50 10 56 16 58 24" />
        <path d="M51 20 L58 25 L59 17" />
      </svg>

      {/* Sparkle dots — left mid-lower */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        className="absolute left-[18%] top-[49%] h-8 w-8 sm:left-[20%] sm:top-[48%] sm:h-9 sm:w-9 lg:left-[33%] lg:top-[39%]"
      >
        <circle cx="14" cy="18" r="4" />
        <circle cx="28" cy="12" r="2.5" />
        <circle cx="34" cy="28" r="5" />
        <circle cx="18" cy="34" r="2.5" />
      </svg>
    </div>
  );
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
          alt="Beach backdrop"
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

        {/* Layer 1.5: White line-art beach doodles */}
        <BeachDoodles />

        {/* Layer 2: Upper sky headline — staggered two lines nudged slightly toward center on mobile, single line on sm+ */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-8 pt-16 text-center sm:flex-none sm:justify-start sm:pb-0 sm:pt-20 lg:pt-24">
          <h1 className="flex w-full max-w-[295px] flex-col gap-7 font-black uppercase leading-[0.9] tracking-[-0.03em] text-[#FDF9EE] drop-shadow-[0_10px_30px_rgba(16,35,44,0.22)] text-[clamp(4rem,22vw,10rem)] sm:block sm:max-w-none sm:gap-0 sm:whitespace-nowrap sm:text-[clamp(3.75rem,15vw,10rem)] select-none">
            <span className="self-start sm:inline sm:pr-4">Flio</span>
            <span className="self-end sm:inline">Neo</span>
          </h1>
        </div>
        
        {/* Layer 3: Grounded scooter — slightly larger on both mobile & desktop */}
        <div className="relative z-20 mx-auto -mt-2 flex w-[min(94vw,430px)] justify-center pb-[112px] sm:-mt-6 sm:w-[min(64vw,520px)] sm:pb-[88px] lg:-mt-10 lg:w-[min(45vw,580px)] lg:pb-[70px]">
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
              sizes="(max-width: 639px) 94vw, (max-width: 1023px) 64vw, 580px"
              className="pointer-events-none h-auto w-full select-none drop-shadow-[0_22px_36px_rgba(16,35,44,0.18)]"
            />
          </div>
        </div>

        {/* Tighter bottom fade into Section 2 (#5BA9D0) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#5BA9D0] via-[#5BA9D0]/70 to-transparent sm:h-32"
        />

        {/* Layer 4: Bottom action bar */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex w-full items-center justify-center px-5 pb-5 sm:justify-end sm:px-10 sm:pb-6 lg:px-16">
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
          <SplitText
            text="TONE ON TONE"
            className="font-oswald text-5xl font-bold uppercase leading-none tracking-[0.02em] text-[#1D232A] sm:text-7xl lg:text-8xl"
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
                clean tones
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