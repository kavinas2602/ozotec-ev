"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";

gsap.registerPlugin(ScrollTrigger);

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const MILESTONES = [
  {
    year: "2002",
    tag: "FOUNDATION",
    title: "An engineering beginning",
    description:
      "Founded by K. Barathan, Ozotec began its journey in technology and engineering.",
    stat: "Telecom & Textile Roots",
  },
  {
    year: "2018",
    tag: "PIVOT",
    title: "A new direction in mobility",
    description:
      "Ozotec turned its engineering experience towards electric vehicles.",
    stat: "EV R&D Shift",
  },
  {
    year: "2020",
    tag: "ROAD",
    title: "Flio takes to the road",
    description:
      "The first Flio brought the company's electric mobility vision to riders.",
    stat: "Urban Commuter Line",
  },
  {
    year: "2024",
    tag: "UTILITY",
    title: "The arrival of Bheem",
    description:
      "Bheem joined the journey, with a focus on practical everyday utility.",
    stat: "High-Payload Platform",
  },
];

const PILLARS = [
  {
    eyebrow: "Sustainability First",
    title: "Lower-emission mobility built for daily scale.",
    body: "We work towards cleaner urban movement and encourage practical choices in how people commute.",
    metric: "ZERO TAILPIPE",
  },
  {
    eyebrow: "Innovation With Purpose",
    title: "Engineering that earns its place on the road.",
    body: "We focus on technology that makes riding, charging, and ownership simpler and more dependable.",
    metric: "PRACTICAL TECH",
  },
  {
    eyebrow: "People At The Centre",
    title: "Designed around real riders and working lives.",
    body: "Safety, comfort, and long-term service guide every decision from prototype to showroom.",
    metric: "RIDER FIRST",
  },
  {
    eyebrow: "Built In Tamil Nadu",
    title: "Rooted in local craft, tuned for Indian streets.",
    body: "Every chassis, pack, and calibration reflects the realities of heat, load, and everyday distance.",
    metric: "LOCAL ROOTS",
  },
];

const APPROACH = [
  {
    step: "01",
    label: "RESEARCH",
    title: "Start with a useful question.",
    description:
      "Understand the real journeys, payloads, and constraints a vehicle has to serve.",
  },
  {
    step: "02",
    label: "ENGINEERING",
    title: "Give ideas a practical form.",
    description:
      "Connect drivetrain efficiency, thermal margin, and everyday utility.",
  },
  {
    step: "03",
    label: "MANUFACTURING",
    title: "Bring the vision to the road.",
    description:
      "Build electric vehicles around consistent quality and long-term serviceability.",
  },
];

const LEADERS = [
  {
    name: "Barathan K",
    role: "Founder & CEO",
    note: "Guiding Ozotec from telecom and textile engineering into electric mobility.",
    image: "/images/leader-barathan.jpg",
  },
  {
    name: "Padmavathi B",
    role: "Joint Director",
    note: "Shaping operations, governance, and sustainable organizational growth.",
    image: "/images/leader-padmavathi.jpg",
  },
  {
    name: "Monish Kumar J",
    role: "Joint Director",
    note: "Driving execution, product alignment, and long-term market expansion.",
    image: "/images/leader-monish.jpg",
  },
];

export default function AboutPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);

  const animateChapterTo = (nextIdx: number) => {
    const root = rootRef.current;
    if (!root) return;
    const stage = root.querySelector<HTMLElement>("[data-chapter-stage]");
    if (!stage) return;

    const dir = nextIdx >= activeIndexRef.current ? 1 : -1;
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);

    gsap.fromTo(
      stage,
      {
        opacity: 0.15,
        x: dir * 48,
        rotateY: dir * -7,
        scale: 0.97,
      },
      {
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.45,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Hero Beat 1 -> Beat 2 cross-fade
      gsap.fromTo(
        "[data-hero-beat-1]",
        { opacity: 1, y: 0, scale: 1 },
        {
          opacity: 0,
          y: -36,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero-stage]",
            start: "top top",
            end: "45% top",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        "[data-hero-beat-2]",
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero-stage]",
            start: "25% top",
            end: "75% top",
            scrub: true,
          },
        }
      );

      // Subtle floating block in purpose band
      gsap.to("[data-float-slow]", {
        y: -22,
        rotate: 4,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-purpose-band]",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      // Pinned scroll-driven chapter deck (2002 -> 2018 -> 2020 -> 2024)
      const pinSection = root.querySelector<HTMLElement>("[data-timeline-pin]");
      const progressBar = root.querySelector<HTMLElement>(
        "[data-timeline-progress]"
      );
      const watermark = root.querySelector<HTMLElement>(
        "[data-year-watermark]"
      );

      if (pinSection && progressBar) {
        ScrollTrigger.create({
          id: "ozotec-story-pin",
          trigger: pinSection,
          start: "top 10%",
          end: "+=1600",
          pin: true,
          scrub: 0.35,
          onUpdate: (self) => {
            gsap.set(progressBar, { scaleX: self.progress });
            if (watermark) {
              gsap.set(watermark, { x: (0.5 - self.progress) * 140 });
            }

            const idx = Math.min(
              MILESTONES.length - 1,
              Math.floor(self.progress * MILESTONES.length)
            );
            if (idx !== activeIndexRef.current) {
              animateChapterTo(idx);
            }
          },
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const activeMilestone = MILESTONES[activeIndex] ?? MILESTONES[0];

  return (
    <main
      ref={rootRef}
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-[#F3F4F6] text-black antialiased`}
    >
      {/* 1. SCROLL-DISSOLVE STATEMENT STAGE */}
      <section
        data-hero-stage
        className="relative h-[155vh] w-full bg-neutral-950 text-white"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6">
          <img
            src="/images/ozotec-heritage-story.jpg"
            alt=""
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 grayscale contrast-125"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-neutral-950"
          />

          <div data-hero-beat-1 className="relative z-10 max-w-4xl text-center">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/65">
              About Ozotec
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
              Rethinking
              <br />
              Everyday Mobility.
            </h1>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/vehicles"
                className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              >
                Explore Vehicles
              </Link>
              <a
                href="#story"
                className="rounded-full border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-white/10"
              >
                Our Story
              </a>
            </div>
          </div>

          <div
            data-hero-beat-2
            className="pointer-events-none absolute inset-x-6 z-10 mx-auto max-w-3xl text-center opacity-0"
          >
            <p className="text-2xl font-medium leading-[1.35] tracking-[-0.02em] text-white sm:text-4xl lg:text-[42px]">
              We&apos;re re-imagining how people move through cities—turning two
              decades of engineering discipline into practical electric rides.
            </p>
          </div>
        </div>
      </section>

      {/* 2. PURPOSE BAND */}
      <section
        data-purpose-band
        className="relative w-full bg-[#F3F4F6] py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          data-float-slow
          className="pointer-events-none absolute right-8 top-12 hidden h-36 w-36 rounded-3xl border border-black/10 bg-white/60 lg:block"
        />

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60">
                Our Purpose
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-black sm:text-5xl lg:text-6xl">
                <SplitText
                  text="Innovation to serve society."
                  className="block"
                  delay={30}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.15}
                  textAlign="left"
                />
              </h2>
              <p className="mt-5 max-w-xl text-base leading-[1.7] text-neutral-600">
                Founded in 2002 by K. Barathan, Ozotec grew out of telecom and
                textile engineering before pivoting to electric vehicles in 2018.
                Every frame and battery choice is built for longevity, not
                novelty.
              </p>
            </div>

            <AnimatedContent
              distance={45}
              direction="vertical"
              duration={0.75}
              ease="power3.out"
              scale={0.96}
              className="lg:col-span-6"
            >
              <div className="flex flex-col items-center rounded-[28px] bg-white p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-12">
                <img
                  src="/images/ozotec-purpose-scooter.png"
                  alt="Ozotec electric scooter"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-60 w-auto object-contain grayscale contrast-110 sm:h-72"
                />
                <div className="mt-6 flex w-full items-center justify-between border-t border-black/10 pt-4 text-xs uppercase tracking-[0.16em] text-neutral-600">
                  <span>Tamil Nadu</span>
                  <span>2002 – Present</span>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 3. PINNED SCROLL CHAPTER DECK (distinctive animated transitions) */}
      <section
        id="story"
        data-timeline-pin
        className="w-full bg-neutral-200/90 py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-black px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white">
                0{activeIndex + 1} / 04
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-600">
                Scroll to scrub chapters
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-neutral-600">
                {activeMilestone.stat}
              </span>
              <div className="h-[3px] w-32 overflow-hidden rounded-full bg-black/15 sm:w-48">
                <div
                  data-timeline-progress
                  className="h-full w-full origin-left scale-x-0 bg-black"
                />
              </div>
            </div>
          </div>

          <div style={{ perspective: "1200px" }}>
            <div
              data-chapter-stage
              className="relative overflow-hidden rounded-[32px] bg-neutral-950 p-8 text-white shadow-[0_18px_45px_rgba(0,0,0,0.18)] sm:p-14"
            >
              {/* Scrubbing giant year watermark */}
              <div
                aria-hidden="true"
                data-year-watermark
                className="pointer-events-none absolute -right-6 -top-10 select-none font-mono text-[130px] font-bold leading-none tracking-tighter text-white/[0.06] sm:text-[220px]"
              >
                {activeMilestone.year}
              </div>

              <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">
                    {activeMilestone.year} · {activeMilestone.tag}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                    {activeMilestone.title}
                  </h3>
                </div>
                <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
                  <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                    {activeMilestone.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {MILESTONES.map((item, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={item.year}
                  type="button"
                  onClick={() => {
                    animateChapterTo(index);
                    const trigger = ScrollTrigger.getById("ozotec-story-pin");
                    if (trigger) {
                      const targetProgress =
                        (index + 0.15) / MILESTONES.length;
                      const scrollY =
                        trigger.start +
                        (trigger.end - trigger.start) * targetProgress;
                      window.scrollTo({ top: scrollY, behavior: "smooth" });
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 ${
                    active
                      ? "-translate-y-1 border-black bg-black text-white shadow-lg"
                      : "border-black/10 bg-white text-black hover:border-black/30"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] opacity-70">
                    <span>{item.year}</span>
                    <span>{item.tag}</span>
                  </div>
                  <p className="mt-2.5 text-sm font-semibold sm:text-base">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 2-COLUMN EDITORIAL PILLARS */}
      <section className="w-full bg-[#F3F4F6] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60">
                Leading The Way
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-black sm:text-5xl">
                <SplitText
                  text="Principles that hold up."
                  className="block"
                  delay={30}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.15}
                  textAlign="left"
                />
              </h2>
            </div>
            <p className="max-w-sm text-sm text-neutral-600">
              Four commitments shaping every scooter and utility platform we ship.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PILLARS.map((pillar, idx) => (
              <AnimatedContent
                key={pillar.eyebrow}
                distance={40}
                direction="vertical"
                duration={0.7}
                delay={idx * 0.06}
                threshold={0.12}
              >
                <div className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <div className="p-8 sm:p-10">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold leading-snug text-black sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                      {pillar.body}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-black/10 bg-neutral-100 px-8 py-5 sm:px-10">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-black">
                      {pillar.metric}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-black" />
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 5. APPROACH */}
      <section className="w-full bg-neutral-950 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">
                Our Approach
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl">
                Built in India. Made for everyday needs.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-white/75">
                From research and engineering to local manufacturing, our focus
                stays on practical electric mobility.
              </p>
              <Link
                href="/ownership"
                className="mt-7 inline-block border-b border-white pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:opacity-70"
              >
                Electric Ownership
              </Link>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
              {APPROACH.map((item) => (
                <div
                  key={item.step}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs text-white/50 sm:col-span-2">
                    {item.step} / {item.label}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-white/75">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEADERSHIP (Bigger editorial portrait cards) */}
      <section className="w-full bg-[#F3F4F6] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-black/60">
                Leadership
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-[-0.03em] text-black sm:text-5xl">
                <SplitText
                  text="People behind the purpose."
                  className="block"
                  delay={30}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.15}
                  textAlign="left"
                />
              </h2>
            </div>
            <p className="max-w-xs text-sm text-neutral-600">
              The team guiding Ozotec&apos;s engineering and mobility roadmap.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERS.map((leader, idx) => (
              <AnimatedContent
                key={leader.name}
                distance={40}
                direction="vertical"
                duration={0.7}
                delay={idx * 0.08}
                threshold={0.12}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-neutral-200">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-full w-full object-cover object-top grayscale contrast-110 transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                        {leader.role}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-black sm:text-3xl">
                        {leader.name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                        {leader.note}
                      </p>
                    </div>
                  </div>
                </article>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLOSING CTA */}
      <section className="w-full border-t border-black/10 bg-white py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-4 sm:px-6 lg:px-8 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Let&apos;s Move Forward
            </p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight text-black">
              Find your place in the journey.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/vehicles"
              className="rounded-full bg-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
            >
              Find your Ozotec
            </Link>
            <Link
              href="/partner"
              className="rounded-full border border-black px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-black transition hover:bg-black hover:text-white"
            >
              Partner with us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}