'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const SHOWCASE_SPECS = [
  { label: 'Certified Payload', value: '295 KG' },
  { label: 'Peak Torque', value: '150 NM' },
  { label: 'Motor Power', value: '3 KW BLDC' },
  { label: 'Top Speed', value: '65 KM/H' },
];

const SPEC_CATEGORIES = [
  {
    title: 'Powertrain & Performance',
    subtitle: 'Mid-drive torque tuned for heavy loads and steep climbs',
    items: [
      {
        label: 'Motor',
        points: [
          '3 kW BLDC mid-drive motor (7.1:1 reduction ratio)',
          '150 Nm torque at the wheel (22 Nm at the motor)',
        ],
      },
      {
        label: 'Top Speed & Climbing',
        points: ['Up to 65 km/h top speed', '22° gradeability for steep inclines'],
      },
      {
        label: 'Riding Modes',
        points: [
          'Eco, Standard, and Sport modes',
          'Dedicated Reverse Assist for heavy loads in tight spaces',
        ],
      },
      {
        label: 'Transmission',
        points: ['Chain drive (optional belt drive on select trims)'],
      },
    ],
  },
  {
    title: 'Battery & Charging',
    subtitle: 'IP67-rated LiFePO₄ architecture with fast-charge support',
    items: [
      {
        label: 'Chemistry & Protection',
        points: [
          'LiFePO₄ (LFP) in IP67 die-cast aluminum casing',
          'Intelligent BMS with thermal alerts',
        ],
      },
      {
        label: 'Capacity Options',
        points: [
          'Modular packs: 1.75 / 2 / 2.6 / 3 / 4 kWh',
          'Sakthi Plus listings typically pair a ~2 kWh pack',
        ],
      },
      {
        label: 'Charging',
        points: [
          'Standard home AC: ~4.5 hours (0–80%)',
          'Fast / chariot charging: ~1 hour (20–80%) on supported packs',
        ],
      },
    ],
  },
  {
    title: 'Load Capacity & Chassis',
    subtitle: 'Dual steel trellis frame engineered for commercial hauling',
    items: [
      {
        label: 'Payload Rating',
        points: [
          '295 kg certified load capacity',
          'Up to 350 kg max designed (400 kg reinforced rear frames)',
        ],
      },
      {
        label: 'Frame & Suspension',
        points: [
          'Dual steel tubular trellis frame',
          'Front telescopic forks & heavy-duty dual rear shocks',
        ],
      },
      {
        label: 'Wheels & Brakes',
        points: [
          '16-inch spoke wheels with CBS',
          '130 mm front drum / 110 mm rear drum + regen braking',
        ],
      },
      {
        label: 'Cargo Modularity',
        points: [
          'Custom mounts for water cans, gas cylinders, milk crates & flatbeds',
        ],
      },
    ],
  },
  {
    title: 'Smart & Utility Features',
    subtitle: 'Connected fleet telemetry and rider-first safety alerts',
    items: [
      {
        label: 'SmartMatrix Digital Console',
        points: [
          'Speed, odometer, voltage & State of Charge (SOC)',
          'Charge cycle count & Recommended Travel Range (RTR)',
        ],
      },
      {
        label: 'Connectivity',
        points: [
          'Bluetooth / GSM via Ozotec ConZo mobile app',
          'Remote diagnostics, trip history & navigation',
        ],
      },
      {
        label: 'Convenience & Safety',
        points: [
          'USB charging port & dedicated hazard lights',
          'Buzzer warning if battery temperature exceeds 55°C',
        ],
      },
    ],
  },
];

export default function BheemPage() {
  const [openSpecIndex, setOpenSpecIndex] = useState<number | null>(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const showcaseRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 460);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (showcaseRef.current && watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { x: 50 },
          {
            x: -50,
            ease: 'none',
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, []);

  const handleRequestQuote = () => {
    setQuoteSubmitted(false);
    setIsQuoteOpen(true);
  };

  const handleExploreSpecs = () => {
    document.getElementById('bheem-specs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main
      className={`bheem-page min-h-screen w-full bg-[#F4F4F2] pb-28 text-[#111111] transition-colors duration-300 dark:bg-black dark:text-[#F4F4F2] ${plusJakarta.className} ${plusJakarta.variable}`}
    >
      <style>{`
        /* ENFORCE PLUS JAKARTA SANS EVERYWHERE */
        .bheem-page,
        .bheem-page * {
          font-family: var(--font-jakarta), 'Plus Jakarta Sans', sans-serif !important;
        }

        /* ORIGINAL HERO TOKENS */
        .bheem-page {
          --hero-bg: linear-gradient(135deg, #eef2f6 0%, #f8fafc 50%, #e2e8f0 100%);
          --hero-wm: rgba(17, 19, 21, 0.05);
          --text: #111315;
          --text-muted: #525252;
          --text-subtle: #737373;
          --border: rgba(0, 0, 0, 0.1);
          --btn-primary-bg: #111315;
          --btn-primary-text: #ffffff;
          --btn-secondary-bg: rgba(0, 0, 0, 0.05);
          --btn-secondary-text: #111315;
        }

        .dark .bheem-page,
        [data-theme='dark'] .bheem-page {
          --hero-bg: radial-gradient(circle at 68% 45%, #1f242c 0%, #0d1014 48%, #07080a 100%);
          --hero-wm: rgba(255, 255, 255, 0.045);
          --text: #f5f7fa;
          --text-muted: #a3a3a3;
          --text-subtle: #737373;
          --border: rgba(255, 255, 255, 0.12);
          --btn-primary-bg: #ffffff;
          --btn-primary-text: #0b0d10;
          --btn-secondary-bg: rgba(255, 255, 255, 0.08);
          --btn-secondary-text: #ffffff;
        }

        @keyframes driveInRightToLeft {
          0% { transform: translateX(110vw); opacity: 0; }
          15% { opacity: 1; }
          75% { transform: translateX(-16px); }
          100% { transform: translateX(0); opacity: 1; }
        }
        .vehicle-drive-in {
          animation: driveInRightToLeft 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes vehicleJump {
          0% { transform: translateY(0); }
          30% { transform: translateY(-28px); }
          55% { transform: translateY(0); }
          75% { transform: translateY(-10px); }
          100% { transform: translateY(0); }
        }
        .vehicle-jump {
          transition: transform 0.25s ease;
          cursor: pointer;
        }
        .vehicle-jump:hover {
          animation: vehicleJump 0.6s ease-out;
        }
      `}</style>

      {/* 1. ORIGINAL BHEEM HERO (WITH LARGER SCOOTER) */}
      <section
        aria-label="Bheem Plus Shakthi Hero"
        className="relative flex min-h-[calc(100svh-80px)] w-full flex-col justify-between overflow-hidden px-5 py-10 sm:px-8 lg:px-14"
        style={{ background: 'var(--hero-bg)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-0 top-[18%] z-0 flex justify-center overflow-hidden px-2"
        >
          <span
            className="whitespace-nowrap font-extrabold uppercase leading-none tracking-[0.04em]"
            style={{
              fontSize: 'clamp(5.5rem, 20vw, 18rem)',
              color: 'var(--hero-wm)',
            }}
          >
            BHEEM
          </span>
        </div>

        <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-6 py-4 lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'var(--text-muted)' }}
            >
              Commercial Workhorse
            </p>
            <h1
              className="mt-2 text-5xl font-extrabold uppercase leading-[0.95] tracking-[-0.03em] sm:text-6xl lg:text-7xl"
              style={{ color: 'var(--text)' }}
            >
              Bheem Plus
              <span className="block" style={{ color: 'var(--text-subtle)' }}>
                Shakthi
              </span>
            </h1>
            <p
              className="mt-4 max-w-md text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-muted)' }}
            >
              3 kW BLDC mid-drive power with 150 Nm wheel torque, IP67 LiFePO₄
              battery safety, and a 295 kg certified payload on a dual steel
              tubular trellis frame.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRequestQuote}
                className="cursor-pointer rounded-full px-6 py-3 text-sm font-semibold shadow-md transition hover:opacity-85"
                style={{
                  backgroundColor: 'var(--btn-primary-bg)',
                  color: 'var(--btn-primary-text)',
                }}
              >
                Request Quote
              </button>
              <button
                type="button"
                onClick={handleExploreSpecs}
                className="cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition hover:opacity-80"
                style={{
                  backgroundColor: 'var(--btn-secondary-bg)',
                  color: 'var(--btn-secondary-text)',
                  border: '1px solid var(--border)',
                }}
              >
                Explore Specs
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-7">
            <img
              src="/images/vehicles/bheem/bheem.png"
              alt="Ozotec Bheem Plus Shakthi electric utility scooter"
              draggable={false}
              className="vehicle-drive-in vehicle-jump relative z-10 w-full max-w-[680px] max-h-[460px] object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.28)] sm:max-h-[540px] lg:max-h-[680px] lg:w-[118%] lg:max-w-[920px] lg:translate-x-4"
            />
          </div>
        </div>
      </section>

      {/* 2. STUDIO SHOWCASE + 4-COLUMN SPEC DOCK */}
      <section
        id="bheem-showcase"
        ref={showcaseRef}
        aria-label="Bheem Plus Shakthi Overview"
        className="relative w-full overflow-hidden bg-[#F4F4F2] px-5 pt-20 pb-16 dark:bg-black sm:px-8 lg:px-14 lg:pt-28 lg:pb-20"
      >
        <div className="relative mx-auto flex max-w-[1280px] flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-[#FAF9F6] px-4 py-1.5 dark:border-white/15 dark:bg-neutral-900">
            <span className="h-1.5 w-1.5 rounded-full bg-[#111111] dark:bg-white" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-600 dark:text-neutral-300">
              Built For Daily Hauling
            </span>
          </div>

          {/* Vehicle Stage with Parallax Watermark */}
          <div className="relative flex w-full flex-col items-center justify-center py-4 sm:py-6">
            <div
              ref={watermarkRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center overflow-hidden"
            >
              <span
                className="whitespace-nowrap font-extrabold uppercase leading-none tracking-[0.04em] text-black/[0.045] dark:text-white/[0.05]"
                style={{ fontSize: 'clamp(6rem, 20vw, 19rem)' }}
              >
                BHEEM
              </span>
            </div>

            <img
              src="/images/vehicles/bheem/ozo-bheem.png"
              alt="Ozotec Bheem Plus Shakthi side profile"
              draggable={false}
              onError={(e) => {
                e.currentTarget.src = '/images/vehicles/bheem/bheem.png';
              }}
              className="vehicle-jump relative z-10 mx-auto w-full max-w-[640px] max-h-[440px] object-contain sm:max-h-[540px] lg:max-h-[640px] lg:max-w-[880px]"
            />

            <div
              aria-hidden="true"
              className="relative z-0 -mt-4 h-5 w-[260px] rounded-full bg-black/20 blur-lg dark:bg-black/65 sm:w-[380px] lg:w-[440px]"
            />
          </div>

          <div className="relative z-10 mt-6 flex flex-col items-center">
            <h2 className="text-4xl font-extrabold uppercase tracking-[-0.03em] text-[#111111] dark:text-[#F4F4F2] sm:text-5xl">
              Easy To Supply
            </h2>
            <p className="mt-2 max-w-md text-sm text-neutral-600 dark:text-neutral-400">
              Engineered for water cans, gas cylinders, milk crates, and heavy
              last-mile delivery racks.
            </p>
          </div>

          {/* 4-Column Floating Spec Dock */}
          <div className="relative z-10 mt-12 w-full max-w-[1040px] overflow-hidden rounded-3xl border border-neutral-300/70 bg-[#FAF9F6] shadow-sm dark:border-white/10 dark:bg-neutral-900">
            <div className="grid grid-cols-2 divide-y divide-neutral-300/60 dark:divide-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
              {SHOWCASE_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col items-center justify-center px-6 py-7 transition-colors hover:bg-[#EAEAE6]/50 dark:hover:bg-white/[0.03]"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">
                    {spec.label}
                  </p>
                  <p className="mt-1.5 text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111] dark:text-[#F4F4F2] sm:text-3xl">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. DESIGN BENTO GRID */}
      <section
        id="bheem-design"
        aria-label="Bheem Plus Shakthi Design"
        className="w-full bg-[#F4F4F2] px-5 py-16 dark:bg-black sm:px-8 lg:px-14"
      >
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-8 border-l-2 border-[#111111] pl-5 dark:border-white">
            <h2 className="text-3xl font-extrabold uppercase leading-none tracking-[-0.03em] text-[#111111] dark:text-[#F4F4F2] sm:text-4xl">
              Design
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Dual steel tubular trellis frame & modular cargo mounts
            </p>
          </div>

          {/* Wide Top Card */}
          <div className="relative mb-5 h-[420px] w-full overflow-hidden rounded-3xl border border-neutral-300/70 bg-[#FAF9F6] p-8 dark:border-white/10 dark:bg-neutral-900 sm:h-[460px] sm:p-10">
            <h3 className="relative z-10 text-lg font-semibold leading-snug tracking-[-0.01em] text-[#111111] dark:text-[#F4F4F2]">
              16" Spoke Wheels &
              <br />
              Dual Steel Trellis
            </h3>
            <img
              src="/images/vehicles/bheem/bheem-right.png"
              alt="Bheem Plus Shakthi front forks and 16-inch spoke wheel"
              draggable={false}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="absolute bottom-[-16px] left-1/2 z-0 h-[90%] w-auto -translate-x-1/2 scale-105 object-contain object-bottom"
            />
          </div>

          {/* Asymmetric Bottom Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="relative h-[400px] overflow-hidden rounded-3xl border border-neutral-300/70 bg-[#FAF9F6] p-8 dark:border-white/10 dark:bg-neutral-900 md:col-span-5 sm:h-[440px]">
              <h3 className="relative z-10 text-right text-lg font-semibold leading-snug tracking-[-0.01em] text-[#111111] dark:text-[#F4F4F2]">
                Modular Rear
                <br />
                Cargo Carrier
              </h3>
              <img
                src="/images/vehicles/bheem/bheem-subtle.png"
                alt="Bheem Plus Shakthi rear cargo carrier mount"
                draggable={false}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="absolute bottom-6 left-1/2 z-0 max-h-[340px] w-[86%] -translate-x-1/2 scale-125 object-contain"
              />
            </div>

            <div className="relative h-[400px] overflow-hidden rounded-3xl border border-neutral-300/70 bg-[#FAF9F6] p-8 dark:border-white/10 dark:bg-neutral-900 md:col-span-7 sm:h-[440px]">
              <h3 className="relative z-10 text-lg font-semibold leading-snug tracking-[-0.01em] text-[#111111] dark:text-[#F4F4F2]">
                SmartMatrix Console &
                <br />
                ConZo Connectivity
              </h3>
              <img
                src="/images/vehicles/bheem/bheem topdue.png"
                alt="Bheem Plus Shakthi rider cockpit and long seat"
                draggable={false}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="absolute bottom-[-8px] left-1/2 z-0 h-[86%] max-h-[360px] w-auto -translate-x-1/2 scale-110 object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPANDABLE TECHNICAL SPECIFICATIONS */}
      <section
        id="bheem-specs"
        aria-label="Bheem Plus Shakthi Technical Specifications"
        className="w-full bg-[#F4F4F2] px-5 py-16 dark:bg-black sm:px-8 lg:px-14"
      >
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-8 border-l-2 border-[#111111] pl-5 dark:border-white">
            <h2 className="text-3xl font-extrabold uppercase leading-none tracking-[-0.03em] text-[#111111] dark:text-[#F4F4F2] sm:text-4xl">
              Specifications
            </h2>
            <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400">
              Powertrain, battery protection, chassis rating, and smart telemetry
            </p>
          </div>

          <div className="space-y-3.5">
            {SPEC_CATEGORIES.map((category, idx) => {
              const isOpen = openSpecIndex === idx;
              return (
                <div
                  key={category.title}
                  className="overflow-hidden rounded-2xl bg-[#EBEBEF] transition-colors dark:bg-neutral-900"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSpecIndex(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between px-6 py-5 text-left sm:px-8 sm:py-6"
                  >
                    <div>
                      <h3 className="text-xl font-bold uppercase tracking-[-0.02em] text-[#111111] dark:text-[#F4F4F2] sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400 sm:text-sm">
                        {category.subtitle}
                      </p>
                    </div>

                    {/* Circular white + button */}
                    <span
                      aria-hidden="true"
                      className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-xl font-light text-[#111111] shadow-sm transition-transform duration-300 dark:bg-neutral-800 dark:text-white"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="grid grid-cols-1 gap-5 border-t border-black/5 px-6 pb-6 pt-5 dark:border-white/10 sm:grid-cols-2 sm:px-8 sm:pb-7">
                      {category.items.map((item) => (
                        <div key={item.label}>
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                            {item.label}
                          </p>
                          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[#111111] dark:text-neutral-200">
                            {item.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FLOATING STICKY BOTTOM BAR */}
      <div
        className={`fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-all duration-300 ${
          showStickyBar
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <div className="flex w-full max-w-4xl items-center justify-between rounded-full border border-neutral-300/80 bg-[#FAF9F6]/90 px-5 py-2.5 shadow-xl shadow-black/15 backdrop-blur-xl dark:border-white/15 dark:bg-neutral-900/90 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="text-base font-extrabold uppercase tracking-[-0.02em] text-[#111111] dark:text-[#F4F4F2] sm:text-lg">
              Bheem Plus Shakthi
            </span>
            <span className="hidden h-4 w-px bg-neutral-300 dark:bg-white/20 sm:inline-block" />
            <span className="hidden text-xs font-medium text-neutral-600 dark:text-neutral-300 sm:inline">
              295 kg Payload · 150 Nm
            </span>
          </div>

          <button
            type="button"
            onClick={handleRequestQuote}
            className="cursor-pointer rounded-full bg-[#111111] px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-neutral-800 dark:bg-[#F4F4F2] dark:text-black dark:hover:bg-neutral-200 sm:text-sm"
          >
            Request Quote
          </button>
        </div>
      </div>

      {/* 6. REQUEST QUOTE MODAL */}
      {isQuoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl border border-neutral-300/70 bg-[#FAF9F6] p-7 shadow-2xl dark:border-white/10 dark:bg-neutral-900">
            <button
              type="button"
              onClick={() => setIsQuoteOpen(false)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-300 text-neutral-600 hover:bg-neutral-200 dark:border-white/15 dark:text-neutral-300"
            >
              ✕
            </button>

            {quoteSubmitted ? (
              <div className="py-8 text-center">
                <p className="text-3xl">✓</p>
                <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111] dark:text-white">
                  Quote Requested
                </h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  Our commercial fleet team will contact you shortly with
                  pricing for the Bheem Plus Shakthi.
                </p>
                <button
                  type="button"
                  onClick={() => setIsQuoteOpen(false)}
                  className="mt-6 cursor-pointer rounded-full bg-[#111111] px-6 py-2.5 text-xs font-semibold text-[#FAF9F6] dark:bg-white dark:text-black"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSubmitted(true);
                }}
                className="space-y-4"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                    Commercial Fleet Inquiry
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#111111] dark:text-white">
                    Request a Quote
                  </h3>
                </div>

                <input
                  type="text"
                  required
                  placeholder="Full Name / Business Name"
                  className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#111111] dark:border-white/15 dark:bg-black dark:text-white"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#111111] dark:border-white/15 dark:bg-black dark:text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="City / Pincode"
                  className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-sm outline-none focus:border-[#111111] dark:border-white/15 dark:bg-black dark:text-white"
                />

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-[#111111] py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-neutral-800 dark:bg-white dark:text-black"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}