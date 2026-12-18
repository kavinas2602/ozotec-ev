'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sliders, PhoneCall, Calendar, FileText, Package, X } from 'lucide-react';
import type { VehicleCardItem } from '@/app/vehicles/VehiclesClient';
import { Button } from './ui/button';

export default function Modelmenu({
  vehicles,
  onClose,
}: {
  vehicles: VehicleCardItem[];
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [entered, setEntered] = useState(false);

  const safeIndex = activeIndex < vehicles.length ? activeIndex : 0;
  const active = vehicles[safeIndex];

  useEffect(() => {
    setEntered(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [safeIndex]);

  return (
    <div className="w-full max-h-[min(520px,calc(100dvh-7.5rem))] overflow-y-auto bg-white border-t border-neutral-200 shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 lg:pt-5 lg:pb-8">
        {/* Top-Right Close Button */}
        <div className="flex justify-end mb-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 text-[11px] uppercase tracking-[0.22em] text-neutral-500 hover:text-neutral-950"
          >
            <X className="w-3.5 h-3.5 stroke-[1.75]" />
            <span>Close</span>
          </Button>
        </div>

        {!active ? (
          <div className="py-14 text-center">
            <p className="text-sm font-medium text-neutral-900">
              No vehicles are available right now.
            </p>
            <p className="mt-1 text-xs text-neutral-500">
              Once connected to the API, all models will appear here automatically.
            </p>
            <div className="mt-5">
              <Button
                className="h-10 px-6 rounded-full text-[11px] uppercase tracking-[0.2em]"
                style={{ borderRadius: '9999px' }}
                nativeButton={false}
                render={
                  <Link
                    href="/vehicles"
                    onClick={onClose}
                    style={{ borderRadius: '9999px' }}
                  />
                }
              >
                View Vehicles Page
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-10 items-stretch">
            {/* COLUMN 1: Left Model List */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-1">
              {vehicles.map((model, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <Link
                    key={model.slug}
                    href={`/vehicles/${model.slug}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={onClose}
                    className={`group flex items-center gap-3.5 px-3 py-2.5 transition-all duration-300 ${
                      isSelected
                        ? 'bg-gradient-to-r from-neutral-200/95 via-neutral-100/75 to-transparent'
                        : 'hover:bg-gradient-to-r hover:from-neutral-200/75 hover:via-neutral-100/50 hover:to-transparent'
                    }`}
                  >
                    <div
                      className={`w-20 h-12 xl:w-24 xl:h-14 bg-neutral-200/80 border border-neutral-300/80 flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 ease-out group-hover:translate-x-1.5 ${
                        isSelected ? 'translate-x-1.5' : 'translate-x-0'
                      }`}
                    >
                      {model.image ? (
                        <img
                          src={model.image}
                          alt={model.name}
                          className="h-full w-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                          PNG
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-[15px] xl:text-[16px] font-normal text-neutral-900 leading-tight truncate">
                        {model.name}
                      </p>
                      <p className="text-[11px] xl:text-xs text-neutral-500 mt-0.5 truncate capitalize">
                        {model.category}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* COLUMN 2: Vertical Divider + Title, Copy, Explore & Action Links */}
            <div className="lg:col-span-4 xl:col-span-3 lg:border-l lg:border-neutral-300/80 lg:pl-7 xl:pl-10 flex flex-col justify-between py-1">
              <div>
                <h3 className="text-3xl xl:text-4xl font-light tracking-tight text-neutral-900 leading-none">
                  {active.name}
                </h3>
                <p className="mt-3.5 text-[13px] xl:text-[14px] text-neutral-600 leading-relaxed max-w-md">
                  {active.tagline}
                </p>

                <div className="mt-5">
                  <Button
                    className="h-10 px-7 rounded-full text-[11px] uppercase tracking-[0.2em]"
                    style={{ borderRadius: '9999px' }}
                    nativeButton={false}
                    render={
                      <Link
                        href={`/vehicles/${active.slug}`}
                        onClick={onClose}
                        style={{ borderRadius: '9999px' }}
                      />
                    }
                  >
                    Explore
                  </Button>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-neutral-700">
                <li>
                  <Link
                    href={`/vehicles/${active.slug}#configure`}
                    onClick={onClose}
                    className="inline-flex items-center gap-3 hover:text-[#1F4532] transition-colors"
                  >
                    <Sliders className="w-3.5 h-3.5 shrink-0 stroke-[1.75] text-neutral-500" />
                    <span>Configure Your Own</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/test-ride?model=${active.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-3 hover:text-[#1F4532] transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0 stroke-[1.75] text-neutral-500" />
                    <span>Enquire To Buy</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/test-ride?model=${active.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-3 hover:text-[#1F4532] transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0 stroke-[1.75] text-neutral-500" />
                    <span>Request A Test Ride</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    onClick={onClose}
                    className="inline-flex items-center gap-3 hover:text-[#1F4532] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0 stroke-[1.75] text-neutral-500" />
                    <span>Download Brochure</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ownership"
                    onClick={onClose}
                    className="inline-flex items-center gap-3 hover:text-[#1F4532] transition-colors"
                  >
                    <Package className="w-3.5 h-3.5 shrink-0 stroke-[1.75] text-neutral-500" />
                    <span>Accessories</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* COLUMN 3: Fluid Overlapping Detail Card + Vehicle Cutout */}
            <div className="lg:col-span-5 xl:col-span-6 relative h-[300px] xl:h-[360px] flex items-center justify-center overflow-hidden">
              {/* Top-Right Secondary Detail Accent */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-0 right-0 w-[34%] h-[52%] bg-neutral-200/75"
              />

              {/* Back Layer: Specs Highlight Card */}
              <div
                key={`detail-${active.slug}`}
                className={`absolute top-4 right-4 sm:right-6 w-[78%] h-[74%] z-10 bg-gradient-to-br from-[#F3F6F1] to-neutral-200 border border-neutral-300/80 p-5 flex flex-col justify-between shadow-sm transition-all duration-500 ease-out ${
                  entered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">
                  <span className="truncate">{active.badge}</span>
                  <span className="shrink-0">{active.range}</span>
                </div>
                <p className="self-end text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                  Top speed: {active.topSpeed}
                </p>
              </div>

              {/* Front Layer: Vehicle Cutout */}
              <div
                key={`scooter-${active.slug}`}
                className={`absolute bottom-2 left-0 w-[68%] max-w-[400px] h-[52%] z-20 bg-white/95 backdrop-blur-xs border border-neutral-300 shadow-lg p-5 flex flex-col justify-between pointer-events-none transition-all duration-500 ease-out ${
                  entered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
              >
                {active.image ? (
                  <img
                    src={active.image}
                    alt={active.name}
                    className="absolute inset-0 h-full w-full object-contain p-4 opacity-90"
                  />
                ) : (
                  <div className="flex items-center justify-between text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-400">
                    <span>Vehicle Cutout</span>
                    <span>PNG</span>
                  </div>
                )}
                <div className="relative z-10 mt-auto">
                  <p className="text-lg xl:text-xl font-medium text-neutral-800 leading-tight">
                    {active.name}
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5 capitalize">
                    {active.category}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}