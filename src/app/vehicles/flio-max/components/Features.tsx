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

function FeaturePair({
  imageSrc,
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
            // imageSrc="/images/vehicles/flio-max/features/disc-brake.png"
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
            // imageSrc="/images/vehicles/flio-max/features/led-headlamp.png"
            imageAlt="FLIO MAX LED Headlamp"
            imageLabel="LED Headlamp Close-up"
            cardBg="bg-[#dfeef4]"
            fadeFrom="from-[#dfeef4]"
            desktopImageBg="md:bg-[#f2efe8]"
            imageSide="right"
            delay={0.05}
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Hill Hold Assist
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-max/features/side-stand.png"
            imageAlt="FLIO MAX Side Stand Sensor"
            imageLabel="Side Stand Close-up"
            cardBg="bg-[#f2efe8]"
            fadeFrom="from-[#f2efe8]"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Side Stand
              <br />
              Sensor
            </h3>
          </FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 2: EASE                                                  */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Ease" className="space-y-5">
          <ChapterHeading eyebrow="Easy" title="EASE" />

          <FeaturePair
            // imageSrc="/images/vehicles/flio-max/features/rear-wheel.png"
            imageAlt="FLIO MAX Rear Profile"
            imageLabel="Handlebar / Rear Shot"
            cardBg="bg-white"
            fadeFrom="from-white"
            desktopImageBg="md:bg-[#f2efe8]"
            imageSide="right"
          >
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Reverse Mode
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-max/features/cluster-usb.png"
            imageAlt="FLIO MAX 3.5 inch display and USB port"
            imageLabel="USB Port & Cluster Close-up"
            cardBg="bg-[#dfeef4]"
            fadeFrom="from-[#dfeef4]"
            imageSide="left"
            mergedOnDesktop
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Cruise Control
              <br />
              USB Port
            </h3>
          </FeaturePair>

          <FeaturePair
            // imageSrc="/images/vehicles/flio-max/features/dual-battery.png"
            imageAlt="FLIO MAX Dual Battery"
            imageLabel="Dual Battery Shot"
            cardBg="bg-[#1d222b]"
            fadeFrom="from-[#1d222b]"
            desktopImageBg="md:bg-white"
            imageSide="right"
            dark
            delay={0.05}
          >
            <h3 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Dual Battery
              <br />
              <span className="text-[#9bc5ef]">Up to 300 km</span>
            </h3>
          </FeaturePair>
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CHAPTER 3: FITTINGLY                                             */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Fit and Space" className="space-y-5">
          <ChapterHeading eyebrow="Fits" title="FITTINGLY" />

          <FeaturePair
            // imageSrc="/images/vehicles/flio-max/features/seat.png"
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
            // imageSrc="/images/vehicles/flio-max/features/trunk-35l.png"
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
        </section>

        {/* ---------------------------------------------------------------- */}
        {/* CLOSING: Compare & Test Ride                                     */}
        {/* ---------------------------------------------------------------- */}
        <section aria-label="Choose your color" className="pt-8 text-center">
          <SplitText
            text="CHOOSE YOUR RIDE"
            className="font-oswald text-4xl font-bold uppercase tracking-[0.02em] text-[#1d222b] sm:text-5xl"
            delay={35}
            duration={0.55}
            ease="power3.out"
            threshold={0.1}
          />
          <div className="mt-3">
            <Link
              href="/compare"
              className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[#3e6f9e] hover:underline"
            >
              Compare Flio Models &rsaquo;
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { name: 'Glossy White', src: undefined, label: 'White Scooter' },
              { name: 'Cosmic Blue', src: undefined, label: 'Blue Scooter' },
              { name: 'Glossy Silver', src: undefined, label: 'Silver Scooter' },
            ].map((variant, i) => (
              <AnimatedContent
                key={variant.name}
                distance={75}
                direction="vertical"
                duration={0.8}
                ease="back.out(1.2)"
                initialOpacity={0}
                animateOpacity
                scale={0.92}
                threshold={0.1}
                delay={i * 0.08}
                once={false}
              >
                <div className="flex flex-col items-center rounded-3xl bg-white p-6">
                  <div className="relative flex aspect-[4/3] min-h-[200px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#f4f5f7] sm:min-h-[220px]">
                    {variant.src ? (
                      <Image
                        src={variant.src}
                        alt={`FLIO MAX in ${variant.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 33vw"
                        className="object-contain p-4"
                      />
                    ) : (
                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6b7280]">
                        {variant.label}
                      </span>
                    )}
                  </div>
                  <p className="mt-5 text-base font-semibold text-[#1d222b]">
                    {variant.name}
                  </p>
                </div>
              </AnimatedContent>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/test-ride"
              className="inline-flex items-center justify-center rounded-full bg-[#1d222b] px-9 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-[#3e6f9e]"
            >
              Book a Test Ride
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}