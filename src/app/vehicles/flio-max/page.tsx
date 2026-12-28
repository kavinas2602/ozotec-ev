import Image from 'next/image';
import ColorVariants from './components/ColorVariants';
import ScrollExpand from '@/components/reactbits/ScrollExpand';
import FlioMaxFeatures from './components/Features';

export default function FlioMaxPage() {
  return (
    <main className="bg-[#e6e8ec] text-[#1d222b]">
      {/* FLIO MAX Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#e6e8ec]">
        <div className="relative aspect-[16/9] max-h-[82vh] w-full lg:max-h-[88vh]">
          <Image
            src="/images/vehicles/flio-max/hero.png"
            alt="FLIO MAX electric scooter in Cosmic Blue"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#e6e8ec] to-transparent" />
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