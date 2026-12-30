'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';
import { ShieldCheck, Droplets, Wind } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_CARD_BG: Record<string, string> = {
  'bg-white': 'md:bg-white',
  'bg-[#dfeef4]': 'md:bg-[#dfeef4]',
  'bg-[#f2efe8]': 'md:bg-[#f2efe8]',
  'bg-[#1d222b]': 'md:bg-[#1d222b]',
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
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#3e6f9e]">
        {eyebrow}
      </p>
      <SplitText
        text={title}
        className="mt-2 font-oswald text-6xl font-bold uppercase leading-none tracking-[0.02em] text-[#1d222b] sm:text-8xl"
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
  delay = 0,
}: {
  imageSrc?: string;
  imageAlt: string;
  imageLabel: string;
  title: string;
  subtitle: string;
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
      threshold={0.1}
      delay={delay}
      once={false}
    >
      <div className="relative h-[300px] w-full overflow-hidden rounded-3xl bg-[#1d222b] sm:h-[360px] lg:h-[400px]">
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

        {/* Subtle dark gradient so white HTML text stays readable */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/55 via-black/15 to-transparent" />

        {/* Bottom-left HTML text overlay */}
        <div className="absolute bottom-6 left-6 z-10 max-w-md text-left text-white sm:bottom-10 sm:left-10">
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h3>
          <p className="mt-2 text-sm font-medium text-white/90 sm:text-base">
            {subtitle}
          </p>
        </div>
      </div>
    </AnimatedContent>
  );
}

function FeaturePair({
  imageSrc,
  imageSrcs,
  intervalMs = 2500,
  imageAlt,
  imageLabel,
  cardBg = 'bg-white',
  fadeFrom = 'from-white',
  imageSide = 'left',
  desktopImageBg = 'md:bg-[#f4f5f7]',
  dark = false,
  mergedOnDesktop = false,
  children,
  delay = 0,
}: {
  imageSrc?: string;
  imageSrcs?: string[];
  intervalMs?: number;
  imageAlt: string;
  imageLabel: string;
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
  const images =
    imageSrcs && imageSrcs.length > 0 ? imageSrcs : imageSrc ? [imageSrc] : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  return (
    <AnimatedContent
      distance={75}
      direction="vertical"
      duration={0.8}
      ease="back.out(1.2)"
      initialOpacity={0}
      animateOpacity
      scale={0.92}
      threshold={0.1}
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
            dark ? 'text-white' : 'text-[#1d222b]'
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
          {images.length > 0 ? (
            <>
              {images.map((src, idx) => (
                <Image
                  key={src}
                  src={src}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`object-cover object-bottom transition-opacity duration-700 ease-in-out ${
                    idx === activeIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
              {/* Soft top fade on mobile so non-transparent photos melt into the card */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${fadeFrom} to-transparent md:hidden`}
              />
            </>
          ) : (
            <div
              className={`flex h-full min-h-[250px] items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.14em] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[400px] ${
                dark ? 'text-white/50' : 'text-[#6b7280]'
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

function UsbPortCard({ delay = 0 }: { delay?: number }) {
  return (
    <AnimatedContent
      distance={75}
      direction="vertical"
      duration={0.8}
      ease="back.out(1.2)"
      initialOpacity={0}
      animateOpacity
      scale={0.92}
      threshold={0.1}
      delay={delay}
      once={false}
    >
      <div className="overflow-hidden rounded-3xl bg-[#dfeef4] md:grid md:grid-cols-2">
        {/* Graphic Side — Minimal Port Icon on soft slate gradient */}
        <div className="flex min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-[#bcc6d0] via-[#9aa6b2] to-[#7d8a97] px-8 py-12 text-white sm:min-h-[300px] md:order-1 md:min-h-[340px] lg:min-h-[400px]">
          <svg
            viewBox="0 0 180 76"
            className="w-40 drop-shadow-sm sm:w-48 lg:w-56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer rounded port frame */}
            <rect
              x="6"
              y="6"
              width="168"
              height="64"
              rx="18"
              stroke="white"
              strokeWidth="9"
            />
            {/* Inner flat tongue */}
            <rect x="34" y="29" width="112" height="18" rx="6" fill="white" />
          </svg>
          <p className="mt-5 text-2xl font-medium tracking-[0.22em] text-white/95 sm:text-3xl">
            USB PORT
          </p>
        </div>

        {/* Text Side */}
        <div className="flex flex-col items-center justify-center px-8 py-12 text-center text-[#1d222b] md:order-2 md:min-h-[340px] md:p-8 lg:min-h-[400px] lg:p-14">
          <span className="mb-1 text-xl font-bold text-[#3e6f9e] sm:text-2xl">
            5V / 2A*
          </span>
          <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            USB Charging
            <br />
            Port
          </h3>
        </div>
      </div>
    </AnimatedContent>
  );
}

function IpRatingCard({ delay = 0 }: { delay?: number }) {
  return (
    <AnimatedContent
      distance={75}
      direction="vertical"
      duration={0.8}
      ease="back.out(1.2)"
      initialOpacity={0}
      animateOpacity
      scale={0.92}
      threshold={0.1}
      delay={delay}
      once={false}
    >
      <div className="flex min-h-[260px] flex-col items-center justify-center gap-6 rounded-3xl bg-white px-8 py-12 text-center text-[#1d222b] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[380px]">
        <div>
          <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            IP67 Rated*
          </h3>
          <p className="mt-2 text-sm text-[#1d222b]/70 sm:text-base">
            Dust-tight and splash resistant.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl bg-[#f4f5f7] px-5 py-3 text-sm font-medium text-[#1d222b]">
            <Wind className="h-4 w-4 text-[#3e6f9e]" />
            <span>Dust</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[#f4f5f7] px-5 py-3 text-sm font-medium text-[#1d222b]">
            <Droplets className="h-4 w-4 text-[#3e6f9e]" />
            <span>Water</span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-[#f4f5f7] px-5 py-3 text-sm font-medium text-[#1d222b]">
            <ShieldCheck className="h-4 w-4 text-[#3e6f9e]" />
            <span>Sealed</span>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
}

export default function FlioMaxFeatures() {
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
    <div className="w-full bg-[#e6e8ec] text-[#1d222b]">
      <div className="mx-auto max-w-[1120px] space-y-24 px-4 py-20 sm:px-6 lg:space-y-36 lg:py-32">
        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 1: SAFETY                                                */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Safety" className="space-y-5">
          <ChapterHeading eyebrow="Safer" title="SAFETY" />

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/disc-brake.png"
            imageAlt="FLIO MAX Front and Rear Disc Brakes"
            imageLabel="Disc Brake Close-up"
            cardBg="bg-white"
            fadeFrom="from-white"
            imageSide="left"
            mergedOnDesktop
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Dual Disc Brakes
            </h3>
          </FeaturePair>

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/hill-hold.png"
            imageAlt="FLIO MAX Hill Hold Assist"
            imageLabel="Hill Hold Assist Close-up"
            cardBg="bg-white"
            fadeFrom="from-white"
            desktopImageBg="md:bg-[#f2efe8]"
            imageSide="right"
            delay={0.05}
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Hill Hold Assist
            </h3>
          </FeaturePair>

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/led.png"
            imageAlt="FLIO MAX LED Headlight & Tail Lamp"
            imageLabel="LED Lights Close-up"
            cardBg="bg-[#f2efe8]"
            fadeFrom="from-[#f2efe8]"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              LED Lighting
            </h3>
          </FeaturePair>

          <IpRatingCard delay={0.05} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 2: EASE                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Ease" className="space-y-5">
          <ChapterHeading eyebrow="Easy" title="EASE" />

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/reverse.png"
            imageAlt="FLIO MAX Rear Profile"
            imageLabel="Reverse Mode Shot"
            cardBg="bg-white"
            fadeFrom="from-white"
            desktopImageBg="md:bg-[#f2efe8]"
            imageSide="left"
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Reverse Mode
            </h3>
          </FeaturePair>

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/cruise-control.png"
            imageAlt="FLIO MAX LED Display and Cruise Control Dashboard"
            imageLabel="LED Display & Cruise Control"
            cardBg="bg-[#f2efe8]"
            fadeFrom="from-[#f2efe8]"
            imageSide="right"
            mergedOnDesktop
            delay={0.05}
          >
            <span className="mb-1 text-xl font-bold text-[#3e6f9e] sm:text-2xl">
              Smart Cockpit
            </span>
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              LED Display with
              <br />
              Cruise Control
            </h3>
          </FeaturePair>

          <UsbPortCard delay={0.05} />
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 3: FITTINGLY                                             */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Fit and Space" className="space-y-5">
          <ChapterHeading eyebrow="Fits" title="FITTINGLY" />

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/seat.png"
            imageAlt="FLIO MAX 70 cm Extended Seat"
            imageLabel="Extended Seat Close-up"
            cardBg="bg-[#dfeef4]"
            fadeFrom="from-[#dfeef4]"
            desktopImageBg="md:bg-white"
            imageSide="left"
          >
            <span className="mb-1 text-xl font-bold text-[#3e6f9e] sm:text-2xl">
              70 cm
            </span>
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Extended
              <br />
              Comfy Seat
            </h3>
          </FeaturePair>

          <FeaturePair
            imageSrcs={[
              '/images/vehicles/flio-max/features/trunk.png',
              '/images/vehicles/flio-max/features/trunk-empty.png',
            ]}
            intervalMs={2500}
            imageAlt="FLIO MAX 35L Under-Seat Trunk"
            imageLabel="35L Trunk Close-up"
            cardBg="bg-[#f2efe8]"
            fadeFrom="from-[#f2efe8]"
            desktopImageBg="md:bg-white"
            imageSide="right"
            delay={0.05}
          >
            <span className="mb-1 text-xl font-bold text-[#3e6f9e] sm:text-2xl">
              35 L
            </span>
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Spacious Trunk
            </h3>
          </FeaturePair>

          <FeaturePair
            imageSrc="/images/vehicles/flio-max/features/front-pocket.png"
            imageAlt="FLIO MAX Front Storage Pocket"
            imageLabel="Front Pocket / Bottle Holder"
            cardBg="bg-white"
            fadeFrom="from-white"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Front Storage
              <br />
              Pocket
            </h3>
          </FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 4: MOVE (RANGE & MAX SPEED)                              */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Performance" className="space-y-5">
          <ChapterHeading eyebrow="Ready to" title="MOVE" />

          <FullWidthBanner
            imageSrc="/images/vehicles/flio-max/features/go-far.png"
            imageAlt="FLIO MAX long range ride"
            imageLabel="Go Far — Range Banner"
            title="Go Far"
            subtitle="Range up to 120 km*"
          />

          <FullWidthBanner
            imageSrc="/images/vehicles/flio-max/features/ride-fast.png"
            imageAlt="FLIO MAX riding fast on the road"
            imageLabel="Ride Fast — Speed Banner"
            title="Ride Fast"
            subtitle="Ride up to 75 km/h*"
            delay={0.05}
          />
        </section>
      </div>
    </div>
  );
}