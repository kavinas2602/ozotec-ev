'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import TestRideModal from '@/components/test-ride/TestRideModal';

export default function TestRideBanner() {
  const [testRideOpen, setTestRideOpen] = useState(false);

  return (
    <>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4">
        <div className="relative rounded-2xl bg-black border border-neutral-800 text-white overflow-hidden">
         {/* Background Banner Image */}
<Image
  src="/images/vehicles/hero/banner.png"
  alt="Coastal highway at sunset"
  fill
  priority
  sizes="(min-width: 1440px) 1440px, 100vw"
  className="object-cover object-center brightness-115 contrast-105"
/>

{/* Lighter Gradient Overlay for Readability */}
<div
  aria-hidden="true"
  className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
/>

          {/* Foreground Copy & Buttons */}
          <div className="relative z-10 px-8 sm:px-12 lg:px-16 py-14 sm:py-16 lg:py-20">
            <div className="max-w-xl space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-300">
                Less wondering. More wandering.
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>
              <p className="text-sm sm:text-base text-neutral-200 max-w-md">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTestRideOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-medium text-black hover:bg-neutral-200 transition-colors"
                >
                  Book a test ride
                </button>
                <Link
                  href="/findozo"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/30 backdrop-blur-sm px-6 py-3 text-sm font-medium text-white hover:bg-white/15 transition-colors"
                >
                  <MapPin className="w-4 h-4 stroke-[1.9]" />
                  <span>Find Ozotec</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Popup Modal */}
      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
      />
    </>
  );
}