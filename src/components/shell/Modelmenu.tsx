'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { PhoneCall, Calendar, FileText, X, ArrowUpRight } from 'lucide-react';
import type { VehicleCardItem } from '@/app/vehicles/VehiclesClient';
import { Button } from './ui/button';

function VehicleThumb({
  src,
  alt,
  className = '',
  fallbackText = 'No preview',
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span className="text-[11px] font-medium text-neutral-400">
        {fallbackText}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function Modelmenu({
  vehicles,
  onClose,
}: {
  vehicles: VehicleCardItem[];
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const safeIndex = activeIndex < vehicles.length ? activeIndex : 0;
  const active = vehicles[safeIndex];

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const scheduleSelect = (idx: number) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      setActiveIndex(idx);
    }, 80);
  };

  const selectImmediately = (idx: number) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setActiveIndex(idx);
  };

  return (
    <div className="max-h-[calc(100dvh-6.5rem)] w-full overflow-y-auto border-t border-black/10 bg-white text-black shadow-[0_24px_60px_rgba(0,0,0,0.06)] antialiased">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-3 pb-5 sm:px-6 lg:px-8 lg:pt-4 lg:pb-6">
        <div className="mb-2 flex justify-end">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 gap-1.5 rounded-full px-3 text-xs font-medium text-neutral-500 hover:bg-[#F3F4F6] hover:text-black"
          >
            <X className="h-3.5 w-3.5 stroke-[2]" />
            <span>Close</span>
          </Button>
        </div>

        {!active ? (
          <div className="py-12 text-center">
            <p className="text-sm font-medium text-black">
              No vehicles are available right now.
            </p>
            <div className="mt-4">
              <Button
                className="h-10 rounded-full bg-black px-6 text-sm font-medium text-white hover:bg-neutral-800"
                nativeButton={false}
                render={<Link href="/vehicles" onClick={onClose} />}
              >
                View Vehicles
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 xl:gap-8">
            {/* COLUMN 1: Left Model List */}
            <div className="flex flex-col justify-center gap-0 lg:col-span-3">
              {vehicles.map((model, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <Link
                    key={model.slug}
                    href={`/vehicles/${model.slug}`}
                    onMouseEnter={() => scheduleSelect(idx)}
                    onFocus={() => selectImmediately(idx)}
                    onClick={() => {
                      selectImmediately(idx);
                      onClose();
                    }}
                    className={`group flex items-center gap-3.5 rounded-2xl px-2.5 py-2 transition-colors duration-150 ${
                      isSelected ? 'bg-[#F3F4F6]' : 'hover:bg-[#F3F4F6]/60'
                    }`}
                  >
                    <div className="relative flex h-12 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white xl:h-14 xl:w-24">
                      <VehicleThumb
                        key={`thumb-${model.slug}-${model.image}`}
                        src={model.image}
                        alt={model.name}
                        fallbackText="OZOTEC"
                        className="absolute inset-0 h-full w-full object-contain p-1"
                      />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-medium tracking-[-0.01em] text-black">
                        {model.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs capitalize text-neutral-500">
                        {model.category}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* COLUMN 2: Title, Copy, CTA & Action Links */}
            <div className="flex flex-col justify-between py-1 lg:col-span-4 lg:border-l lg:border-black/10 lg:pl-7 xl:col-span-3 xl:pl-9">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                  {active.category}
                </p>
                <h3 className="mt-1 text-2xl font-medium leading-tight tracking-[-0.02em] text-black xl:text-3xl">
                  {active.name}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-600">
                  {active.tagline}
                </p>

                <div className="mt-4">
                  <Button
                    className="h-10 rounded-full bg-black px-6 text-sm font-medium text-white hover:bg-neutral-800"
                    nativeButton={false}
                    render={<Link href={`/vehicles/${active.slug}`} onClick={onClose} />}
                  >
                    Explore model
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>

              <ul className="mt-5 space-y-2 text-sm font-medium text-neutral-600">
                <li>
                  <Link
                    href={`/test-ride?model=${active.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-black"
                  >
                    <PhoneCall className="h-4 w-4 shrink-0 stroke-[1.75] text-neutral-400" />
                    <span>Enquire to buy</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/test-ride?model=${active.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-black"
                  >
                    <Calendar className="h-4 w-4 shrink-0 stroke-[1.75] text-neutral-400" />
                    <span>Request a test ride</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    onClick={onClose}
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-black"
                  >
                    <FileText className="h-4 w-4 shrink-0 stroke-[1.75] text-neutral-400" />
                    <span>Download brochure</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: Locked-Height Studio Vehicle Stage */}
            <div className="lg:col-span-5 xl:col-span-6">
              <div className="flex h-[320px] flex-col justify-between rounded-[24px] bg-[#F3F4F6] p-5 xl:h-[340px]">
                <div className="flex shrink-0 items-center justify-between gap-4">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-neutral-600">
                    {active.badge || active.category}
                  </span>
                  <span className="text-xs font-medium text-neutral-500">
                    {active.range}
                  </span>
                </div>

                <div className="relative my-3 flex h-[180px] w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white xl:h-[200px]">
                  <VehicleThumb
                    key={`stage-${active.slug}-${active.image}`}
                    src={active.image}
                    alt={active.name}
                    fallbackText="Vehicle image not found"
                    className="absolute inset-0 h-full w-full object-contain object-center p-3"
                  />
                </div>

                <div className="flex shrink-0 items-center justify-between border-t border-black/10 pt-3 text-xs text-neutral-600">
                  <div>
                    <span className="text-neutral-400">Range · </span>
                    <span className="font-semibold text-black">{active.range}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400">Top speed · </span>
                    <span className="font-semibold text-black">{active.topSpeed}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}