'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { VehicleCardItem } from '@/lib/vehicles';

export type { VehicleCardItem };

export default function VehiclesClient({
  vehicles,
}: {
  vehicles: VehicleCardItem[];
}) {
  return (
    <section className="w-full bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
          Lineup
        </p>
        <h1 className="mt-2 text-3xl font-medium tracking-[-0.025em] text-black sm:text-5xl">
          Ozotec Vehicles
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {vehicles.map((vehicle) => (
          <Link
            key={vehicle.slug}
            href={`/vehicles/${vehicle.slug}`}
            className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-[#F3F4F6] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                  {vehicle.badge}
                </p>
                <h2 className="mt-1 text-2xl font-medium tracking-[-0.02em] text-black sm:text-3xl">
                  {vehicle.name}
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  {vehicle.tagline}
                </p>
              </div>
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="relative mt-6 h-48 w-full rounded-2xl bg-white p-4 sm:h-56">
              <Image
                src={vehicle.image}
                alt={vehicle.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-black/10 pt-4 text-xs font-medium text-neutral-600">
              <span>Range: {vehicle.range}</span>
              <span>Top Speed: {vehicle.topSpeed}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}