import Image from 'next/image';
import ColorVariants from './components/ColorVariants';
import ScrollExpand from '@/components/reactbits/ScrollExpand';
import FlioMaxFeatures from './components/Features';

export default function FlioMaxPage() {
  return (
    <main className="bg-[#e6e8ec] text-[#1d222b]">
      {/* FLIO MAX Hero Section */}
      <section className="relative w-full overflow-hidden bg-[#e6e8ec]">
        <div className="relative aspect-[16/9] max-h-[82vh] lg:max-h-[88vh] w-full">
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

      {/* All-Color Lineup Gallery — React Bits ScrollExpand */}
      <section aria-label="FLIO MAX Lineup Gallery" className="w-full bg-[#e6e8ec]">
        <ScrollExpand
          src="/images/vehicles/flio-max/lineup-gallery.png"
          alt="FLIO MAX in Glossy White, Cosmic Blue, and Glossy Silver"
          title="Built for every stretch of road"
          scrollHint="Scroll to expand"
          startWidth={48}
          startHeight={60}
          startRadius={24}
          endRadius={0}
          mediaZoom={1.25}
          scrollDistance={1.1}
          holdDistance={0.35}
          smoothing={0.1}
          overlayScrim={0.2}
          useWindowScroll
          enabled
        />
      </section>

      {/* Features Chapters — AnimatedContent + SplitText */}
      <FlioMaxFeatures />
    </main>
  );
}