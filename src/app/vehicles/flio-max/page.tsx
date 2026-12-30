import Image from 'next/image';
import ColorVariants from './components/ColorVariants';
import ScrollExpand from '@/components/reactbits/ScrollExpand';
import FlioMaxFeatures from './components/Features';

export default function FlioMaxPage() {
  return (
    <main className="bg-[#e6e8ec] text-[#1d222b]">
      {/* FLIO MAX Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#1d222b]">
        <div className="relative min-h-[68svh] w-full sm:min-h-[75vh] lg:h-[88vh]">
          <Image
            src="/images/vehicles/flio-max/hero/hero.png"
            alt="FLIO MAX electric scooter"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_35%] md:object-[center_35%]"
          />

          {/* Subtle dark gradient for text readability */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

          {/* Hero Text Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1120px] flex-col items-start px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80 sm:text-sm">
              Ozotec EV
            </p>
            <h1 className="mt-1 font-oswald text-6xl font-bold uppercase leading-[0.95] tracking-[0.02em] text-white sm:text-7xl lg:text-8xl">
              FLIO MAX
            </h1>
            <p className="mt-2 max-w-md text-sm font-medium text-white/90 sm:text-base">
              Built for every stretch of road.
            </p>
          </div>
        </div>
      </section>

      {/* Color Variants Section */}
      <ColorVariants />

      {/* City Ride Showcase — Contained Landscape ScrollExpand */}
      <section aria-label="FLIO MAX City Ride Showcase" className="w-full bg-[#e6e8ec] py-8 md:py-16">
        <ScrollExpand
          src="/images/vehicles/flio-max/lineup-gallery.png"
          alt="FLIO MAX riding through the city"
          title="Built for every stretch of road"
          scrollHint="Scroll to expand"
          startWidth={62}
          startHeight={68}
          startRadius={28}
          endRadius={24}
          mediaZoom={1.15}
          scrollDistance={0.9}
          holdDistance={0.25}
          smoothing={0.1}
          overlayAlign="left"
          overlayScrim={0.8}
          useWindowScroll
          enabled
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#3e6f9e] md:text-white/80">
            Flio Max
          </p>
          <h2 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-[#1d222b] md:mt-2 md:text-4xl md:text-white lg:text-5xl">
            Born for the
            <br />
            daily stretch.
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4b5563] md:mt-3 md:text-white/85">
            Dual disc brakes, 35 L under-seat storage, and up to 300 km range with dual battery.
          </p>
        </ScrollExpand>
      </section>

      {/* Features Chapters — AnimatedContent + SplitText */}
      <FlioMaxFeatures />
    </main>
  );
}