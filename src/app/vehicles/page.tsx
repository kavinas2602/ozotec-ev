'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/shell/ui/button';
import TestRideModal from '@/components/test-ride/TestRideModal';

type OfficialModel =
  | 'Flio Neo'
  | 'Flio Pro'
  | 'Flio Max'
  | 'Bheem Plus Shakthi';

interface VehicleCard {
  name: OfficialModel;
  category: 'Scooter' | 'Utility Moped';
  href: string;
  image: string;
  tagline: string;
  range: string;
  topSpeed: string;
  startingPrice: string;
}

const VEHICLES: VehicleCard[] = [
  {
    name: 'Flio Neo',
    category: 'Scooter',
    href: '/vehicles/flio-neo',
    image: '/images/vehicles/flio-neo/shades/powder-blue.png',
    tagline: 'Light, calm city commuting with 1, 2, or 3 kWh options.',
    range: 'Up to 120 km*',
    topSpeed: 'Up to 45 km/h*',
    startingPrice: 'Confirm price*',
  },
  {
    name: 'Flio Pro',
    category: 'Scooter',
    href: '/vehicles/flio-pro',
    image: '/images/vehicles/flio-pro/shades/green.png',
    tagline: 'Balanced everyday range and sharper daily composure.',
    range: 'Confirm variant*',
    topSpeed: 'Confirm variant*',
    startingPrice: 'Confirm price*',
  },
  {
    name: 'Flio Max',
    category: 'Scooter',
    href: '/vehicles/flio-max',
    image: '/images/vehicles/flio-max/shades/white.png',
    tagline: 'Longer-distance urban mobility with expanded capability.',
    range: 'Confirm variant*',
    topSpeed: 'Confirm variant*',
    startingPrice: 'Confirm price*',
  },
  {
    name: 'Bheem Plus Shakthi',
    category: 'Utility Moped',
    href: '/vehicles/bheem-plus-shakthi',
    image: '/images/vehicles/bheem-plus-shakthi/hero.png',
    tagline: 'Heavy-duty utility hauler built for cargo and commercial runs.',
    range: 'Confirm variant*',
    topSpeed: 'Confirm variant*',
    startingPrice: 'Confirm price*',
  },
];

export default function VehiclesPage() {
  const [filter, setFilter] = useState<'All' | 'Scooter' | 'Utility Moped'>('All');
  const [testRideModel, setTestRideModel] = useState<OfficialModel | null>(null);

  const visibleVehicles =
    filter === 'All'
      ? VEHICLES
      : VEHICLES.filter((vehicle) => vehicle.category === filter);

  return (
    <main className="min-h-screen w-full bg-[#F3F4F6] text-black antialiased">
      <section className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Ozotec Lineup
            </p>
            <h1 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
              Vehicles.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              Choose a model to explore variants, charging specs, and studio
              finishes.
            </p>
          </div>

          <div className="inline-flex self-start rounded-full bg-white p-1 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
            {(['All', 'Scooter', 'Utility Moped'] as const).map((tab) => {
              const active = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? 'bg-black text-white'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleVehicles.map((vehicle) => (
            <article
              key={vehicle.name}
              className="group flex flex-col justify-between rounded-[28px] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.16)] sm:p-9"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {vehicle.category}
                    </span>
                    <h2 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-black sm:text-[28px]">
                      {vehicle.name}
                    </h2>
                  </div>

                  <Link
                    href={vehicle.href}
                    aria-label={`Explore ${vehicle.name}`}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#F3F4F6] text-black transition group-hover:bg-black group-hover:text-white"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-500">
                  {vehicle.tagline}
                </p>

                {/* Open Studio Vehicle Stage (no inner gray box) */}
                <div className="relative my-6 h-56 w-full sm:h-64">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Clean 3-column Spec Strip */}
                <div className="grid grid-cols-3 gap-4 border-t border-black/10 pt-5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                      Range
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-tight text-black sm:text-[15px]">
                      {vehicle.range}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                      Top speed
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-tight text-black sm:text-[15px]">
                      {vehicle.topSpeed}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-400">
                      Starting at
                    </p>
                    <p className="mt-1 text-sm font-semibold tracking-tight text-black sm:text-[15px]">
                      {vehicle.startingPrice}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button
                  className="h-10 rounded-full bg-black px-6 text-sm font-medium text-white hover:bg-neutral-800"
                  render={<Link href={vehicle.href} />}
                >
                  Explore model
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setTestRideModel(vehicle.name)}
                  className="h-10 cursor-pointer rounded-full border-0 bg-[#F3F4F6] px-6 text-sm font-medium text-black shadow-none hover:bg-neutral-200"
                >
                  Book test ride
                </Button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs text-neutral-500">
          *Indicative figures. Verify final image paths, prices, and variant
          specs with your dealer before publishing.
        </p>
      </section>

      <TestRideModal
        isOpen={testRideModel !== null}
        onClose={() => setTestRideModel(null)}
        defaultModel={testRideModel ?? 'Flio Neo'}
        mode="test-ride"
      />
    </main>
  );
}