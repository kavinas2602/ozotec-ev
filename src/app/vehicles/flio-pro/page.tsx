"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScooterPaintCarousel from "@/components/ScooterPaintCarousel";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import {
  FLIO_PRO_COLORS,
  FLIO_PRO_STARTING_PRICE,
  type FlioProColor,
} from "@/data/flioPro";

gsap.registerPlugin(ScrollTrigger);

interface CarouselCard {
  title: string;
  image: string;
  alt: string;
}

const STYLE_CARDS: CarouselCard[] = [
  {
    title: "Signature LED Headlamp",
    image: "/images/vehicles/flio-pro/pro-front.png",
    alt: "Flio Pro LED headlamp close-up",
  },
  {
    title: "Wraparound Tail Lamp",
    image: "/images/vehicles/flio-pro/tail-light.png",
    alt: "Flio Pro sculpted ergonomic seat",
  },
  {
    title: 'Aerodynamic Body Design',
    image: "/images/vehicles/flio-pro/pro-leftcut.png",
    alt: "Flio Pro front disc brake and alloy wheel",
  },
  {
    title: "Smart Digital Console",
    image: "/images/vehicles/flio-pro/pro-dash.png",
    alt: "Ozotec Flio Pro front stance",
  },
];

function FeatureCarousel({ cards }: { cards: CarouselCard[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (index: number) => {
    const clamped = Math.max(0, Math.min(index, cards.length - 1));
    setActiveIndex(clamped);
    if (!scrollRef.current) return;
    const child = scrollRef.current.children[clamped] as HTMLElement | undefined;
    if (child) {
      scrollRef.current.scrollTo({
        left: child.offsetLeft - scrollRef.current.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full">
      <div
        ref={scrollRef}
        onScroll={() => {
          if (!scrollRef.current) return;
          const cardWidth = scrollRef.current.firstElementChild
            ? (scrollRef.current.firstElementChild as HTMLElement).offsetWidth + 20
            : 340;
          const next = Math.round(scrollRef.current.scrollLeft / cardWidth);
          setActiveIndex(Math.max(0, Math.min(next, cards.length - 1)));
        }}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((card) => (
          <div
            key={card.title}
            className="group relative aspect-[4/3] w-[82vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-2xl border border-neutral-300/70 bg-[#FAF9F6] shadow-sm dark:border-white/10 dark:bg-neutral-900 sm:w-[340px] md:w-[360px]"
          >
            <img
              src={card.image}
              alt={card.alt}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
            />
            <span className="absolute bottom-5 left-5 right-12 text-sm font-medium tracking-wide text-white drop-shadow-sm">
              {card.title}
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-xs text-white backdrop-blur-md transition-colors group-hover:bg-[#FAF9F6] group-hover:text-[#111111]"
            >
              ↗
            </span>
          </div>
        ))}
      </div>

   <div className="mt-6 flex justify-center">
        <div className="inline-flex items-center gap-3 rounded-full bg-white px-2 py-1.5 shadow-md shadow-black/5 ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            className="flex h-8 w-8 items-center justify-center rounded-full text-base text-[#111111] transition-colors hover:bg-neutral-100 disabled:opacity-30 dark:text-white dark:hover:bg-white/10"
          >
            ‹
          </button>

          <div className="flex items-center gap-1.5">
            {cards.map((card, i) => (
              <button
                key={card.title}
                type="button"
                onClick={() => scrollToCard(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === i
                    ? "w-5 bg-[#111111] dark:bg-white"
                    : "w-1.5 bg-neutral-300 dark:bg-white/25"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === cards.length - 1}
            aria-label="Next slide"
            className="flex h-8 w-8 items-center justify-center rounded-full text-base text-[#111111] transition-colors hover:bg-neutral-100 disabled:opacity-30 dark:text-white dark:hover:bg-white/10"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FlioProPage() {
  const [selectedColor] = useState<FlioProColor>(FLIO_PRO_COLORS[0]);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const showcaseRef = useRef<HTMLDivElement>(null);
  const scooterExitRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  const aestheticSectionRef = useRef<HTMLElement>(null);
  const aestheticWatermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 460);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Mobile: shorter travel so the scooter stays visible and centered
      mm.add("(max-width: 767px)", () => {
        if (!showcaseRef.current || !scooterExitRef.current) return;
        gsap.set(scooterExitRef.current, { clearProps: "all" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          scooterExitRef.current,
          { x: "-28vw", opacity: 0.4, scale: 0.92, rotate: 0 },
          { x: "0vw", opacity: 1, scale: 1, rotate: 0, ease: "power2.out", duration: 0.35 }
        )
          .to(scooterExitRef.current, {
            x: "0vw",
            duration: 0.3,
          })
          .to(scooterExitRef.current, {
            x: "28vw",
            opacity: 0.4,
            scale: 0.92,
            ease: "power2.in",
            duration: 0.35,
          });
      });

      // Desktop: wide left -> center -> right drive-through
      mm.add("(min-width: 768px)", () => {
        if (!showcaseRef.current || !scooterExitRef.current) return;
        gsap.set(scooterExitRef.current, { clearProps: "all" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: "top 85%",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          scooterExitRef.current,
          { x: "-55vw", opacity: 0.2, rotate: 2 },
          { x: "0vw", opacity: 1, rotate: 0, ease: "power2.out", duration: 0.42 }
        )
          .to(scooterExitRef.current, {
            x: "0vw",
            rotate: 0,
            duration: 0.16,
          })
          .to(scooterExitRef.current, {
            x: "55vw",
            opacity: 0.2,
            rotate: -2,
            ease: "power2.in",
            duration: 0.42,
          });
      });

      if (watermarkRef.current && showcaseRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { x: 40 },
          {
            x: -60,
            ease: "none",
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (aestheticSectionRef.current && aestheticWatermarkRef.current) {
        gsap.fromTo(
          aestheticWatermarkRef.current,
          { x: -50 },
          {
            x: 50,
            ease: "none",
            scrollTrigger: {
              trigger: aestheticSectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handleBookNow = () => {
    console.log("Booking Flio Pro:", selectedColor.name);
  };

  return (
    <main className="min-h-screen w-full bg-[#F4F4F2] pb-28 text-[#111111] transition-colors duration-300 dark:bg-black dark:text-[#F4F4F2]">
      {/* 1. CINEMATIC HERO — BLACK & SOFT OFF-WHITE */}
      <section className="relative flex min-h-[calc(100svh-72px)] w-full flex-col justify-end overflow-hidden bg-black font-[family-name:var(--font-jakarta)]">
        <img
          src="/images/vehicles/flio-pro/pro-background.jpg"
          alt="Ozotec Flio Pro electric scooter"
          className="absolute inset-0 h-full w-full object-cover object-[40%_22%] sm:object-[45%_28%] md:object-[55%_center] lg:object-center"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent md:from-black/90 md:via-black/25 md:to-black/10"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-5 pb-10 pt-52 sm:px-8 sm:pb-12 sm:pt-60 md:gap-8 md:px-14 md:pb-14 md:pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div className="max-w-[580px]">
            <div className="mb-3 inline-flex items-center rounded-full border border-white/30 bg-black/45 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-200 backdrop-blur-md md:mb-4 md:px-4 md:py-1.5 md:text-xs">
              Electric Urban Mobility
            </div>

            <h1 className="text-5xl font-bold leading-[0.98] tracking-tight text-[#FAF9F6] drop-shadow-sm sm:text-6xl md:text-7xl lg:text-8xl">
              Flio Pro
            </h1>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-200 sm:text-[15px] md:mt-4 md:text-base">
              Built for smooth, reliable, and confident everyday city rides—with
              dual-battery flexibility, 50–300 km IDC range, and 2.5 kW peak
              BLDC power.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8 md:gap-3.5">
              <button
                type="button"
                onClick={handleBookNow}
                className="rounded-full bg-[#FAF9F6] px-6 py-3 text-xs font-semibold text-[#111111] shadow-lg shadow-black/30 transition-all hover:scale-[1.02] hover:bg-[#E9E9E5] sm:px-8 sm:py-3.5 sm:text-sm"
              >
                Book a Test Ride
              </button>

              <button
                type="button"
                onClick={() => window.open("/brochures/flio-pro.pdf", "_blank")}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold text-[#FAF9F6] backdrop-blur-md transition-all hover:border-white hover:bg-white/20 sm:px-8 sm:py-3.5 sm:text-sm"
              >
                <span>Download Brochure</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          <div className="grid w-full grid-cols-3 gap-4 rounded-2xl border border-white/20 bg-black/55 px-4 py-3.5 backdrop-blur-xl sm:max-w-md sm:gap-8 sm:px-7 sm:py-4 md:bg-black/45 lg:w-auto lg:max-w-none lg:px-8 lg:py-5">
            <div>
              <p className="text-xl font-bold tracking-tight text-[#FAF9F6] sm:text-2xl lg:text-3xl">
                14L
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-300 sm:text-[11px]">
                Boot Space
              </p>
            </div>
            <div className="border-l border-white/15 pl-4 sm:pl-6 lg:pl-8">
              <p className="text-xl font-bold tracking-tight text-[#FAF9F6] sm:text-2xl lg:text-3xl">
                IP67
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-300 sm:text-[11px]">
                IP54 / IP67 Pack
              </p>
            </div>
            <div className="border-l border-white/15 pl-4 sm:pl-6 lg:pl-8">
              <p className="text-xl font-bold tracking-tight text-[#FAF9F6] sm:text-2xl lg:text-3xl">
                300
              </p>
              <p className="mt-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-300 sm:text-[11px]">
                Max km (IDC)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PARALLAX WATERMARK SHOWCASE — SOFT ALABASTER (#F4F4F2) / BLACK */}
      <section className="relative flex w-full flex-col overflow-hidden bg-[#F4F4F2] transition-colors duration-300 dark:bg-black">
        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8 pt-24 text-center md:pb-12 md:pt-32">
          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.9}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            stagger={0.14}
            threshold={0.2}
            once={false}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500 dark:text-neutral-400">
              Sculpted Efficiency
            </p>
            <h2 className="text-5xl font-bold leading-[1.03] tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-6xl md:text-7xl lg:text-8xl">
              Designed for the road ahead.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-lg md:text-xl">
              Smooth acceleration, Hill Hold Assist, Cruise Control, and
              all-day reliability in a clean modern silhouette.
            </p>
          </AnimatedContent>
        </div>

        <div
          ref={showcaseRef}
          className="relative flex h-[56vh] min-h-[380px] w-full flex-col items-center justify-center overflow-hidden md:h-[78vh] md:min-h-[600px] md:max-h-[900px]"
        >
          {/* Drifting Background Watermark */}
          <div
            ref={watermarkRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[20%] z-0 flex justify-center whitespace-nowrap md:top-[16%]"
          >
            <span className="select-none font-[family-name:var(--font-jakarta)] text-[22vw] font-black uppercase leading-none tracking-[0.08em] text-black/[0.045] dark:text-white/[0.05]">
              FLIO PRO
            </span>
          </div>

          {/* Crisp Foreground Wordmark */}
          <div className="pointer-events-none absolute inset-x-0 top-[6%] z-10 flex justify-center md:top-[8%]">
            <h3 className="select-none text-center font-[family-name:var(--font-jakarta)] text-5xl font-extrabold uppercase tracking-[0.14em] text-[#111111]/90 dark:text-white/95 sm:text-6xl md:text-8xl lg:text-[9rem]">
              FLIO{" "}
              <span className="font-light text-neutral-400 dark:text-neutral-500">
                PRO
              </span>
            </h3>
          </div>

          {/* Scooty Cutout — Left -> Center -> Right on Scroll */}
          <div
            ref={scooterExitRef}
            className="relative z-20 mx-auto mt-10 w-[85%] max-w-[420px] will-change-transform md:absolute md:bottom-[2%] md:left-1/2 md:mt-0 md:w-[68%] md:max-w-[980px] md:-translate-x-1/2 lg:w-[62%]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 left-1/2 h-5 w-[72%] -translate-x-1/2 rounded-full bg-black/20 blur-lg dark:bg-black/60 md:-bottom-2 md:h-10 md:blur-xl"
            />
            <img
              src="/images/vehicles/flio-pro/flio-pro-cutout.png"
              alt="Ozotec Flio Pro Scooter"
              className="relative z-10 mx-auto h-auto w-full object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.22)]"
            />
          </div>
        </div>
      </section>

      {/* 3. SCOOTER PAINT CAROUSEL (COLORS CHANGING) */}
      <ScooterPaintCarousel
        heroWord="FLIO PRO"
        slides={FLIO_PRO_COLORS.map((color) => ({
          id: color.id,
          name: color.name,
          color: color.swatchHex,
          image: color.image,
        }))}
      />

   {/* 4. DESIGN SPOTLIGHT — CLEAN GOGORO-STYLE REVEAL */}
      <section
        ref={aestheticSectionRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#eef2f6] via-[#f4f4f2] to-[#f4f4f2] pb-20 pt-24 font-[family-name:var(--font-jakarta)] dark:from-neutral-950 dark:via-black dark:to-black"
      >
       

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <AnimatedContent
            distance={35}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            stagger={0.1}
            threshold={0.15}
            once={false}
          >
            <p className="mb-3 inline-flex rounded-full border border-neutral-300/70 bg-white/80 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.24em] text-[#111111] backdrop-blur-sm dark:border-white/15 dark:bg-neutral-900 dark:text-neutral-200">
              Featherlight Design
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-5xl md:text-6xl">
              Zero Bulk. Pure Control.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
              Trimmed of excess weight from front apron to tail—giving you a
              nimble, balanced scooter anyone can lift, steer, and park with ease.
            </p>
          </AnimatedContent>

          {/* Heroic tail-light shot with generous width & no overlapping broken cards */}
          <AnimatedContent
            distance={45}
            direction="vertical"
            duration={0.9}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <div className="relative z-10 mx-auto mt-10 flex max-w-4xl justify-center">
              <img
                src="/images/vehicles/flio-pro/flio-pro-first.png"
                alt="Ozotec Flio Pro rear tail light design"
                className="relative z-10 h-auto w-full max-w-[900px] object-contain mix-blend-multiply dark:mix-blend-normal"
              />
            </div>
          </AnimatedContent>
        </div>
      </section>

     {/* 5. UNDER-SEAT STORAGE SPOTLIGHT */}
      <section className="overflow-hidden bg-[#F4F4F2] py-24 font-[family-name:var(--font-jakarta)] dark:bg-black md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <AnimatedContent
            distance={45}
            direction="vertical"
            duration={0.85}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            stagger={0.1}
            threshold={0.2}
            once={false}
          >
            <div className="max-w-lg border-l-2 border-[#111111] pl-5 dark:border-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.26em] text-neutral-500 dark:text-neutral-400">
                Smart Utility
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-4xl md:text-5xl">
                Room for Your Essentials.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                A spacious 14 L under-seat trunk designed to hold your helmet,
                charger, and daily gear—keeping every ride clutter-free and
                weather-sealed.
              </p>
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.95}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <div className="relative mx-auto my-12 max-w-5xl overflow-hidden rounded-[28px] bg-[#E8EAED] dark:bg-neutral-900">
              <img
                src="/images/vehicles/flio-pro/flio-seat.png"
                alt="Ozotec Flio Pro 14L under-seat storage trunk"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </AnimatedContent>

          <AnimatedContent
            distance={40}
            direction="vertical"
            duration={0.85}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <FeatureCarousel cards={STYLE_CARDS} />
          </AnimatedContent>
        </div>
      </section>
      {/* 6. NIMBLE IN EVERY LANE */}
      <section className="overflow-hidden bg-[#F4F4F2] py-24 font-[family-name:var(--font-jakarta)] dark:bg-black md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <AnimatedContent
            distance={50}
            direction="horizontal"
            duration={0.85}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.2}
            once={false}
          >
            <div className="ml-auto max-w-lg border-r-2 border-[#111111] pr-5 text-right dark:border-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.26em] text-neutral-500 dark:text-neutral-400">
                City Agility
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-4xl md:text-5xl">
                Nimble in Every Lane.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                From tight turns to sloped parking ramps, stay in control with
                Hill Hold Assist, Cruise Control, and 5 km/h Reverse Assist.
              </p>
            </div>
          </AnimatedContent>

         <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.95}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <div className="relative mx-auto mt-12 flex max-w-5xl items-center justify-center">
              {/* Cool soft teal/cyan studio backdrop behind the scooter (no card box) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[280px] w-[85%] -translate-x-1/2 -translate-y-1/2 rotate-3 rounded-[999px] bg-gradient-to-tr from-[#c7dfe0] via-[#dfeeed] to-[#eef5f4] blur-[2px] dark:from-[#0d2b2e] dark:via-[#123236] dark:to-transparent sm:h-[380px] md:h-[430px] md:w-[78%]"
              />

              <img
                src="/images/vehicles/flio-pro/pro-backshow.png"
                alt="Ozotec Flio Pro agile city handling"
                className="relative z-10 w-full max-w-2xl object-contain drop-shadow-[0_28px_38px_rgba(0,0,0,0.18)]"
              />
            </div>
          </AnimatedContent>
        </div>
      </section>

      {/* 7. ROOM FOR THE WHOLE RIDE */}
      <section className="overflow-hidden bg-[#F4F4F2] py-24 font-[family-name:var(--font-jakarta)] dark:bg-black md:py-32">
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <AnimatedContent
            distance={50}
            direction="horizontal"
            reverse
            duration={0.85}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.2}
            once={false}
          >
            <div className="max-w-lg border-l-2 border-[#111111] pl-5 dark:border-white">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.26em] text-neutral-500 dark:text-neutral-400">
                Practicality
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-4xl md:text-5xl">
                Room for the Whole Ride.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 sm:text-base">
                Built around everyday errands with an 845 mm long seat, 165 mm
                ground clearance, and dual-battery flexibility for up to 300 km
                IDC range.
              </p>
            </div>
          </AnimatedContent>

         {/* Gogoro-Style Frameless Side-Profile Stage */}
          <AnimatedContent
            distance={60}
            direction="vertical"
            duration={0.95}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <div className="relative mx-auto my-12 flex max-w-5xl flex-col items-center justify-center">
              {/* Soft tilted organic backdrop shape matching Peacock Green */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[260px] w-[88%] -translate-x-1/2 -translate-y-[52%] -rotate-6 rounded-[999px] bg-gradient-to-br from-[#d3e3e2] via-[#e1eceb] to-[#edf2f1] dark:from-[#0f292a] dark:via-[#112224] dark:to-transparent sm:h-[360px] md:h-[420px] md:w-[82%]"
              />

              {/* Frameless Peacock Green Flio Pro (bigger & overlapping the shape) */}
              <div className="relative z-10 flex w-full items-center justify-center px-4 py-6 sm:py-8">
                <img
                  src="/images/vehicles/flio-pro/pro-left.png"
                  alt="Ozotec Flio Pro peacock green side profile"
                  className="h-auto w-full max-w-[820px] object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.16)]"
                />
              </div>

              {/* Clean floating inline spec strip (no heavy box/border) */}
              <div className="relative z-10 mt-6 grid w-full max-w-2xl grid-cols-3 divide-x divide-neutral-300/70 text-center dark:divide-white/15">
                <div className="px-4">
                  <p className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-2xl">
                    845 mm
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    Seat Length
                  </p>
                </div>
                <div className="px-4">
                  <p className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-2xl">
                    165 mm
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    Ground Clearance
                  </p>
                </div>
                <div className="px-4">
                  <p className="text-xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F2] sm:text-2xl">
                    14 L
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">
                    Under-Seat Boot
                  </p>
                </div>
              </div>
            </div>
          </AnimatedContent>

         {/* 2x2 Gogoro-Style Edge-to-Edge Detail Grid */}
          <AnimatedContent
            distance={50}
            direction="vertical"
            duration={0.85}
            ease="power3.out"
            initialOpacity={0}
            animateOpacity
            threshold={0.15}
            once={false}
          >
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3.5 sm:grid-cols-2">
              {/* 1. Wide Flat Footboard */}
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E8EAED] dark:bg-neutral-900">
                <img
                  src="/images/vehicles/flio-pro/pro-space.png"
                  alt="Wide Flat Footboard"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />
                <span className="absolute bottom-5 left-6 text-[15px] font-medium tracking-wide text-white drop-shadow-sm">
                  Wide Flat Footboard
                </span>
              </div>

              {/* 2. Dual Front Storage & Hook */}
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E8EAED] dark:bg-neutral-900">
                <img
                  src="/images/vehicles/flio-pro/pro-frontspace.png"
                  alt="Dual Front Storage & Hook"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />
                <span className="absolute bottom-5 left-6 text-[15px] font-medium tracking-wide text-white drop-shadow-sm">
                  Dual Front Storage & Hook
                </span>
              </div>

              {/* 3. Soft Silver Charging Card */}
              <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-[#aeb3b8] via-[#a3a8ad] to-[#90969c] p-8 text-center text-white dark:from-neutral-800 dark:to-neutral-900">
                <div className="flex h-[74px] w-[156px] items-center justify-center rounded-full border-[8px] border-white">
                  <div className="h-[10px] w-[76px] rounded-full bg-white" />
                </div>
                <p className="mt-4 text-3xl font-semibold tracking-[0.14em] text-white">
                  USB
                </p>
                <span className="absolute bottom-5 left-6 text-[15px] font-medium tracking-wide text-white/95">
                  USB Charging Port & 4–6 hr Home Charge
                </span>
              </div>

              {/* 4. Spacious Under-Seat Trunk */}
              <div className="group relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#E8EAED] dark:bg-neutral-900">
                <img
                  src="/images/vehicles/flio-pro/flio-seat.png"
                  alt="Spacious Under-Seat Trunk"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />
                <span className="absolute bottom-5 left-6 text-[15px] font-medium tracking-wide text-white drop-shadow-sm">
                  Spacious Under-Seat Trunk
                </span>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>


    </main>
  );
}