'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';


gsap.registerPlugin(ScrollTrigger);

// Flio Neo color template tokens:
// - Powder Blue: #74B9DE (surface #EAF4F9)
// - Glacier Blue: #C2D4E6 (surface #E3ECF4)
// - Glossy Charcoal: #424A52 (dark card #1D232A)
// - White: #FFFFFF (page #F8FAFC)
const DESKTOP_CARD_BG: Record<string, string> = {
  'bg-white': 'md:bg-white',
  'bg-[#EAF4F9]': 'md:bg-[#EAF4F9]',
  'bg-[#E3ECF4]': 'md:bg-[#E3ECF4]',
  'bg-[#1D232A]': 'md:bg-[#1D232A]',
};

function ChapterHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="flex flex-col items-center pb-6 text-center sm:pb-10">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#4A89B0]">
        {eyebrow}
      </p>
      <SplitText
        text={title}
        className="mt-2 font-oswald text-6xl font-bold uppercase leading-none tracking-[0.02em] text-[#1D232A] sm:text-8xl"
        delay={40}
        duration={0.6}
        ease="power3.out"
        threshold={0.1}
      />
    </div>
  );
}

function FullWidthBanner({
  imageSrc,
  imageAlt,
  imageLabel,
  title,
  subtitle,
  accentClass = 'text-[#74B9DE]',
  delay = 0,
}: {
  imageSrc?: string;
  imageAlt: string;
  imageLabel: string;
  title: string;
  subtitle: string;
  accentClass?: string;
  delay?: number;
}) {
  return (
    <AnimatedContent
      distance={75}
      direction="vertical"
      duration={0.8}
      ease="back.out(1.2)"
      initialOpacity={0}
      animateOpacity
      scale={0.92}
      threshold={0.15}
      delay={delay}
      once={false}
    >
      <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-[#C2D4E6]/60 bg-[#1D232A] sm:h-[360px] lg:h-[400px]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1120px) 100vw, 1120px"
            className="object-cover object-center"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.14em] text-white/50">
            {imageLabel}
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1D232A]/80 via-[#424A52]/25 to-transparent" />

        <div className="absolute bottom-6 left-6 z-10 max-w-md text-left text-white sm:bottom-10 sm:left-10">
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h3>
          <p className={`mt-2 text-sm font-semibold sm:text-base ${accentClass}`}>
            {subtitle}
          </p>
        </div>
      </div>
    </AnimatedContent>
  );
}

function FeaturePair({
  imageSrc,
  imageAlt,
  imageLabel,
  imageClassName = 'object-cover object-bottom',
  cardBg = 'bg-white',
  fadeFrom = 'from-white',
  imageSide = 'left',
  desktopImageBg = 'md:bg-[#E3ECF4]',
  dark = false,
  mergedOnDesktop = false,
  children,
  delay = 0,
}: {
  imageSrc?: string;
  imageAlt: string;
  imageLabel: string;
  imageClassName?: string;
  cardBg?: string;
  fadeFrom?: string;
  imageSide?: 'left' | 'right';
  desktopImageBg?: string;
  dark?: boolean;
  mergedOnDesktop?: boolean;
  children: React.ReactNode;
  delay?: number;
}) {
  const isImageLeft = imageSide === 'left';

  return (
    <AnimatedContent
      distance={75}
      direction="vertical"
      duration={0.8}
      ease="back.out(1.2)"
      initialOpacity={0}
      animateOpacity
      scale={0.92}
      threshold={0.2}
      delay={delay}
      once={false}
    >
      <div
        className={`overflow-hidden rounded-3xl ${cardBg} md:grid md:grid-cols-2 ${
          mergedOnDesktop
            ? 'md:overflow-hidden md:rounded-3xl'
            : 'md:gap-5 md:overflow-visible md:rounded-none md:bg-transparent'
        }`}
      >
        {/* Text — Always on top on mobile */}
        <div
          className={`flex flex-col items-center justify-center px-8 pb-6 pt-12 text-center md:min-h-[340px] md:p-8 lg:min-h-[400px] lg:p-14 ${
            dark ? 'text-white' : 'text-[#1D232A]'
          } ${
            mergedOnDesktop
              ? ''
              : `md:rounded-3xl ${DESKTOP_CARD_BG[cardBg] ?? 'md:bg-white'}`
          } ${isImageLeft ? 'md:order-2' : 'md:order-1'}`}
        >
          {children}
        </div>

        {/* Image — Always anchored to bottom on mobile */}
        <div
          className={`relative min-h-[250px] w-full overflow-hidden sm:min-h-[300px] md:min-h-[340px] lg:min-h-[400px] ${
            mergedOnDesktop ? '' : `md:rounded-3xl ${desktopImageBg}`
          } ${isImageLeft ? 'md:order-1' : 'md:order-2'}`}
        >
          {imageSrc ? (
            <>
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={imageClassName}
              />
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${fadeFrom} to-transparent md:hidden`}
              />
            </>
          ) : (
            <div
              className={`flex h-full min-h-[250px] items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.14em] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[400px] ${
                dark ? 'text-white/55' : 'text-[#424A52]/65'
              }`}
            >
              {imageLabel}
            </div>
          )}
        </div>
      </div>
    </AnimatedContent>
  );
}

export default function FlioNeoFeatures() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const t1 = setTimeout(refresh, 150);
    const t2 = setTimeout(refresh, 600);
    const ro = new ResizeObserver(refresh);
    ro.observe(document.body);
    window.addEventListener('load', refresh);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div className="w-full bg-[#F8FAFC] text-[#1D232A]">
      <div className="mx-auto max-w-[1120px] space-y-24 px-4 py-20 sm:px-6 lg:space-y-36 lg:py-32">
        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 1: SAFETY                                                */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Safety" className="space-y-5">
          <ChapterHeading eyebrow="Safer" title="SAFETY" />

          <FeaturePair
  imageSrc="/images/vehicles/flio-neo/features/brakes.png"
  imageAlt="Flio Neo disc brakes and 12-inch wheels"
  imageLabel="Disc Brake & 12-Inch Wheel Shot"
  imageClassName="object-contain object-center"
  cardBg="bg-white"
  fadeFrom="from-white"
  desktopImageBg="md:bg-[#EAF4F9]"
  imageSide="left"
  mergedOnDesktop
>
  <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
    Front &amp; Rear
    <br />
    Disc Brakes
  </h3>
</FeaturePair>

          <FeaturePair
            imageSrc="/images/vehicles/flio-neo/features/hill-hold.png"
            imageAlt="Flio Neo Hill Hold Assist"
            imageLabel="Hill Hold Assist Shot"
            cardBg="bg-[#EAF4F9]"
            fadeFrom="from-[#EAF4F9]"
            desktopImageBg="md:bg-[#E3ECF4]"
            imageSide="right"
            delay={0.05}
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Hill Hold Assist
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/cruise-control.jpg"
            imageAlt="Flio Neo Cruise Control"
            imageLabel="Cruise Control Shot"
            cardBg="bg-[#E3ECF4]"
            fadeFrom="from-[#E3ECF4]"
            desktopImageBg="md:bg-white"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Cruise Control
            </h3>
          </FeaturePair>

          <FeaturePair
  imageSrc="/images/vehicles/flio-neo/features/led.jpg"
  imageAlt="Flio Neo full LED headlamp and indicators"
  imageLabel="Full LED Lighting Shot"
  cardBg="bg-white"
  fadeFrom="from-white"
  desktopImageBg="md:bg-[#EAF4F9]"
  imageSide="right"
  imageClassName="object-cover object-top"
  delay={0.05}
>
  <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
    Full LED
    <br />
    Lighting
  </h3>
</FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 2: EASE                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Ease" className="space-y-5">
          <ChapterHeading eyebrow="Easy" title="EASE" />

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/cluster.jpg"
            imageAlt="Flio Neo 3.5-inch display and drive modes"
            imageLabel="3.5-Inch Display & Drive Modes"
            cardBg="bg-white"
            fadeFrom="from-white"
            desktopImageBg="md:bg-[#E3ECF4]"
            imageSide="right"
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Eco · Standard
              <br />
              Sport · Reverse
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/usb-charging.jpg"
            imageAlt="Flio Neo USB charging port and home socket charging"
            imageLabel="USB Port & Home Charging"
            cardBg="bg-[#EAF4F9]"
            fadeFrom="from-[#EAF4F9]"
            desktopImageBg="md:bg-white"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              USB Port &amp;
              <br />
              Home Charge
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/dual-battery.jpg"
            imageAlt="Flio Neo dual battery Li-ion / LFP pack"
            imageLabel="Dual Battery (Li-ion / LFP)"
            cardBg="bg-[#1D232A]"
            fadeFrom="from-[#1D232A]"
            desktopImageBg="md:bg-[#424A52]"
            imageSide="right"
            dark
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Dual Battery
              <br />
              <span className="text-[#74B9DE]">Li-ion / LFP</span>
            </h3>
          </FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 3: SPACE                                                 */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Space" className="space-y-5">
          <ChapterHeading eyebrow="Everyday" title="SPACE" />

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/storage.jpg"
            imageAlt="Flio Neo 22L under-seat boot space"
            imageLabel="22L Boot Space Close-up"
            cardBg="bg-[#E3ECF4]"
            fadeFrom="from-[#E3ECF4]"
            desktopImageBg="md:bg-white"
            imageSide="left"
          >
            <span className="mb-1 text-xl font-bold text-[#4A89B0] sm:text-2xl">
              22 L
            </span>
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Under-Seat
              <br />
              Boot Space
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/seat.jpg"
            imageAlt="Flio Neo 700mm seat length"
            imageLabel="700mm Seat Shot"
            cardBg="bg-[#EAF4F9]"
            fadeFrom="from-[#EAF4F9]"
            desktopImageBg="md:bg-white"
            imageSide="right"
            delay={0.05}
          >
            <span className="mb-1 text-xl font-bold text-[#4A89B0] sm:text-2xl">
              700 mm
            </span>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Seat Length
            </h3>
          </FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 4: MOVE (RANGE ON TOP, MAX SPEED BELOW)                  */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Performance" className="space-y-5">
          <ChapterHeading eyebrow="Ready to" title="MOVE" />

          <FullWidthBanner
            // imageSrc="/images/vehicles/flio-neo/features/go-far.png"
            imageAlt="Flio Neo long range ride"
            imageLabel="Go Far — Range Banner"
            title="Go Far"
            subtitle="Range 50–300 km (IDC)*"
            accentClass="text-[#74B9DE]"
          />

          <FullWidthBanner
            // imageSrc="/images/vehicles/flio-neo/features/ride-fast.png"
            imageAlt="Flio Neo riding fast"
            imageLabel="Ride Fast — Speed Banner"
            title="Ride Fast"
            subtitle="Up to 55 km/h (25 km/h low-speed)*"
            accentClass="text-[#C2D4E6]"
            delay={0.05}
          />
        </section>

        {/* Compare Link */}
        <div className="text-center">
          <Link
            href="/compare"
            className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#424A52] hover:text-[#4A89B0] hover:underline"
          >
            Compare Flio Models &rsaquo;
          </Link>
        </div>
      </div>
    </div>
  );
}