'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_CARD_BG: Record<string, string> = {
  'bg-white': 'md:bg-white',
  'bg-[#EAF4F9]': 'md:bg-[#EAF4F9]',
  'bg-[#E8E4DA]': 'md:bg-[#E8E4DA]',
  'bg-[#10232C]': 'md:bg-[#10232C]',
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
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#2B6E8C]">
        {eyebrow}
      </p>
      <SplitText
        text={title}
        className="mt-2 font-oswald text-6xl font-bold uppercase leading-none tracking-[0.02em] text-[#10232C] sm:text-8xl"
        delay={40}
        duration={0.6}
        ease="power3.out"
        threshold={0.1}
      />
    </div>
  );
}

function FeaturePair({
  imageSrc,
  imageAlt,
  imageLabel,
  cardBg = 'bg-white',
  fadeFrom = 'from-white',
  imageSide = 'left',
  desktopImageBg = 'md:bg-[#EEF5F9]',
  dark = false,
  mergedOnDesktop = false,
  children,
  delay = 0,
}: {
  imageSrc?: string;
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
            dark ? 'text-white' : 'text-[#10232C]'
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
                className="object-cover object-bottom"
              />
              {/* Soft top fade on mobile so non-transparent photos melt into the card */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b ${fadeFrom} to-transparent md:hidden`}
              />
            </>
          ) : (
            <div
              className={`flex h-full min-h-[250px] items-center justify-center px-6 text-center text-xs font-medium uppercase tracking-[0.14em] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[400px] ${
                dark ? 'text-white/50' : 'text-[#10232C]/45'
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
    const timer = setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-[#FAFAF8] text-[#10232C]">
      <div className="mx-auto max-w-[1120px] space-y-24 px-4 py-20 sm:px-6 lg:space-y-36 lg:py-32">
        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 1: SAFETY                                                */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Safety" className="space-y-5">
          <ChapterHeading eyebrow="Safer" title="SAFETY" />

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/brakes.jpg"
            imageAlt="Flio Neo front disc brake and tubeless tyre"
            imageLabel="Front Disc Brake Close-up"
            cardBg="bg-white"
            fadeFrom="from-white"
            imageSide="left"
            mergedOnDesktop
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Front Disc &amp;
              <br />
              Rear Drum*
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/tyres.jpg"
            imageAlt="Flio Neo tubeless tyres"
            imageLabel="Tubeless Tyre Close-up"
            cardBg="bg-[#EAF4F9]"
            fadeFrom="from-[#EAF4F9]"
            desktopImageBg="md:bg-[#E8E4DA]"
            imageSide="right"
            delay={0.05}
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Tubeless Tyres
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
            imageAlt="Flio Neo digital cluster and ride modes"
            imageLabel="Digital Cluster & Ride Modes"
            cardBg="bg-white"
            fadeFrom="from-white"
            desktopImageBg="md:bg-[#E8E4DA]"
            imageSide="right"
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Eco · Standard
              <br />
              Sport · Reverse
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/charging.jpg"
            imageAlt="Flio Neo standard home socket charging"
            imageLabel="Home Socket Charging Shot"
            cardBg="bg-[#EAF4F9]"
            fadeFrom="from-[#EAF4F9]"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Standard Home
              <br />
              Socket Charge
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-neo/features/battery.jpg"
            imageAlt="Flio Neo removable lithium-ion battery"
            imageLabel="Lithium-ion Battery Shot"
            cardBg="bg-[#10232C]"
            fadeFrom="from-[#10232C]"
            desktopImageBg="md:bg-white"
            imageSide="right"
            dark
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Lithium-ion
              <br />
              <span className="text-[#7AC5E8]">Up to 120 km*</span>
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
            imageAlt="Flio Neo 22L under-seat storage"
            imageLabel="22L Under-Seat Storage Close-up"
            cardBg="bg-[#E8E4DA]"
            fadeFrom="from-[#E8E4DA]"
            desktopImageBg="md:bg-white"
            imageSide="left"
          >
            <span className="mb-1 text-xl font-bold text-[#2B6E8C] sm:text-2xl">
              22 L*
            </span>
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Under-Seat
              <br />
              Storage
            </h3>
          </FeaturePair>
        </section>

        {/* Compare Link */}
        <div className="text-center">
          <Link
            href="/compare"
            className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#2B6E8C] hover:underline"
          >
            Compare Flio Models &rsaquo;
          </Link>
        </div>
      </div>
    </div>
  );
}