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
        <div className="relative rounded-2xl bg-[#1F4532] text-white overflow-hidden">
          {/* Decorative Rings & Lightning Watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[65%] opacity-20"
          >
            <circle cx="380" cy="200" r="180" stroke="white" strokeWidth="1" />
            <circle cx="380" cy="200" r="260" stroke="white" strokeWidth="1" />
            <path
              d="M475 55L405 180H460L420 315L520 155H460L475 55Z"
              fill="white"
              fillOpacity="0.18"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-8 sm:px-12 lg:px-16 pt-12 lg:py-0">
            {/* Left Copy & Buttons */}
            <div className="lg:col-span-7 lg:py-16 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                Less wondering. More wandering.
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>
              <p className="text-sm sm:text-base text-white/80 max-w-md">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTestRideOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F3F6F1] px-7 py-3 text-sm font-medium text-[#1F4532] hover:bg-white transition-colors"
                >
                  Book a test ride
                </button>
                <Link
                  href="/findozo"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 stroke-[1.9]" />
                  <span>Find Ozotec</span>
                </Link>
              </div>
            </div>

            {/* Right Scooter Image (replace path with your actual PNG in public/images/) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
              <Image
                src="/images/vehicles/flio-white.png"
                alt="Ozotec Electric Scooter"
                width={460}
                height={420}
                className="w-64 sm:w-80 lg:w-[340px] h-auto object-contain object-bottom drop-shadow-2xl"
              />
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