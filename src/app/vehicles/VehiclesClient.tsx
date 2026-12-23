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
    <section className="w-full px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
      <div className="mb-10">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
          Lineup
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-medium tracking-tight">
          Ozotec Vehicles
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {vehicles.map((vehicle) => (
          <Link
            key={vehicle.slug}
            href={`/vehicles/${vehicle.slug}`}
            className="group relative overflow-hidden rounded-3xl bg-[#F4F5F7] dark:bg-neutral-900 border border-black/5 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between min-h-[340px]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-500 dark:text-white/60">
                  {vehicle.badge}
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-medium tracking-tight">
                  {vehicle.name}
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-white/70">
                  {vehicle.tagline}
                </p>
              </div>
              <span className="w-9 h-9 rounded-full bg-white dark:bg-white/10 inline-flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="relative h-48 sm:h-56 w-full mt-6">
              <Image
                src={vehicle.image}
                alt={vehicle.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-contain object-bottom transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs font-medium text-neutral-600 dark:text-white/75">
              <span>Range: {vehicle.range}</span>
              <span>Top Speed: {vehicle.topSpeed}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}