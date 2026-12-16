'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sliders, PhoneCall, Calendar, FileText, Package, X } from 'lucide-react';
import { Button } from './ui/button';

const MODELS = [
  {
    name: 'Flio Neo',
    subtitle: 'Everyday Scooter',
    slug: 'flio-neo',
    description:
      'Effortlessly refined for daily city journeys, Flio Neo blends classic scooter proportions with silent electric agility and everyday comfort.',
    backdropTone: 'from-stone-200 to-stone-300',
    detailLabel: 'Flio Neo • Cockpit & Saddle',
    vehicleLabel: 'Flio Neo',
  },
  {
    name: 'Flio Pro',
    subtitle: 'Performance Scooter',
    slug: 'flio-pro',
    description:
      'Built for brisk urban commutes with upgraded torque, connected ride modes, and confident highway-ready stability.',
    backdropTone: 'from-slate-200 to-slate-300',
    detailLabel: 'Flio Pro • Digital Cluster & Alloy',
    vehicleLabel: 'Flio Pro',
  },
  {
    name: 'Flio Max',
    subtitle: 'Long-Range Scooter',
    slug: 'flio-max',
    description:
      'Extended battery capacity and plush ergonomics engineered for longer daily routes without range anxiety.',
    backdropTone: 'from-zinc-200 to-neutral-300',
    detailLabel: 'Flio Max • Touring Ergonomics',
    vehicleLabel: 'Flio Max',
  },
  {
    name: 'Bheem',
    subtitle: 'All-Terrain Moped',
    slug: 'bheem',
    description:
      'Rugged tubular frame and high ground clearance designed to handle rough roads, inclines, and heavy daily workloads.',
    backdropTone: 'from-neutral-300 to-stone-300',
    detailLabel: 'Bheem • Suspension & Frame',
    vehicleLabel: 'Bheem',
  },
  {
    name: 'Bheem 2',
    subtitle: 'Utility Moped',
    slug: 'bheem-2',
    description:
      'Purpose-built commercial and multi-utility electric moped with modular load capacity and low running costs.',
    backdropTone: 'from-gray-200 to-zinc-300',
    detailLabel: 'Bheem 2 • Modular Cargo Deck',
    vehicleLabel: 'Bheem 2',
  },
];

export default function Modelmenu({ onClose }: { onClose: () => void }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [entered, setEntered] = useState(false);

  const active = MODELS[activeIndex];

  useEffect(() => {
    setEntered(false);
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  return (
    <div className="w-full bg-white border-t border-neutral-200 shadow-[0_32px_80px_rgba(0,0,0,0.09)]">
      <div className="w-full px-8 lg:px-14 xl:px-20 pt-8 pb-16">
        {/* Top-Right Close Button */}
        <div className="flex justify-end mb-6">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-[11px] uppercase tracking-[0.24em] text-neutral-500 hover:text-neutral-950"
          >
            <X className="w-4 h-4 stroke-[1.75]" />
            <span>Close</span>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
          {/* COLUMN 1: Left Model List with Faded Grey Gradient Highlight */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-2">
            {MODELS.map((model, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <Link
                  key={model.slug}
                  href={`/vehicles/${model.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={onClose}
                  className={`group flex items-center gap-5 px-4 py-4 transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-r from-neutral-200/95 via-neutral-100/75 to-transparent'
                      : 'hover:bg-gradient-to-r hover:from-neutral-200/75 hover:via-neutral-100/50 hover:to-transparent'
                  }`}
                >
                  <div
                    className={`w-28 h-16 bg-neutral-200/80 border border-neutral-300/80 flex items-center justify-center shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-2.5 ${
                      isSelected ? 'translate-x-2.5' : 'translate-x-0'
                    }`}
                  >
                    <span className="text-[10px] font-medium uppercase tracking-wider text-neutral-500">
                      PNG
                    </span>
                  </div>

                  <div>
                    <p className="text-[17px] font-normal text-neutral-900 leading-tight">
                      {model.name}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">{model.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* COLUMN 2: Vertical Divider + Editorial Title, Copy, Explore Button & Action Links */}
          <div className="lg:col-span-3 lg:border-l lg:border-neutral-300/80 lg:pl-10 xl:pl-12 flex flex-col justify-between py-2">
            <div>
              <h3 className="text-4xl xl:text-5xl font-light tracking-tight text-neutral-900 leading-none">
                {active.name}
              </h3>
              <p className="mt-6 text-[14px] xl:text-[15px] text-neutral-600 leading-relaxed max-w-md">
                {active.description}
              </p>

              <div className="mt-8">
                <Button
                  size="lg"
                  className="h-12 px-8 text-xs uppercase tracking-[0.2em]"
                  render={<Link href={`/vehicles/${active.slug}`} onClick={onClose} />}
                >
                  Explore
                </Button>
              </div>
            </div>

            <ul className="mt-14 space-y-4 text-[11px] font-medium tracking-[0.22em] uppercase text-neutral-700">
              <li>
                <Link
                  href={`/vehicles/${active.slug}#configure`}
                  onClick={onClose}
                  className="inline-flex items-center gap-3.5 hover:text-[#1F4532] transition-colors"
                >
                  <Sliders className="w-4 h-4 stroke-[1.75] text-neutral-500" />
                  <span>Configure Your Own</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/test-ride"
                  onClick={onClose}
                  className="inline-flex items-center gap-3.5 hover:text-[#1F4532] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 stroke-[1.75] text-neutral-500" />
                  <span>Enquire To Buy</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/test-ride"
                  onClick={onClose}
                  className="inline-flex items-center gap-3.5 hover:text-[#1F4532] transition-colors"
                >
                  <Calendar className="w-4 h-4 stroke-[1.75] text-neutral-500" />
                  <span>Request A Test Ride</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  onClick={onClose}
                  className="inline-flex items-center gap-3.5 hover:text-[#1F4532] transition-colors"
                >
                  <FileText className="w-4 h-4 stroke-[1.75] text-neutral-500" />
                  <span>Download Brochure</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/ownership"
                  onClick={onClose}
                  className="inline-flex items-center gap-3.5 hover:text-[#1F4532] transition-colors"
                >
                  <Package className="w-4 h-4 stroke-[1.75] text-neutral-500" />
                  <span>Accessories</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: Full-Scale Detail JPG Placeholder + Oversized Overlapping Vehicle PNG Placeholder */}
          <div className="lg:col-span-6 relative min-h-[520px] flex items-center justify-center overflow-hidden">
            {/* Top-Right Secondary Detail Accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 right-0 w-52 h-64 bg-neutral-200/75"
            />

            {/* Back Layer: Large Detail JPG Placeholder (z-10, slides LEFT) */}
            <div
              key={`detail-${active.slug}`}
              className={`relative z-10 sm:ml-24 sm:mr-8 sm:mb-16 w-full h-96 sm:h-[420px] bg-gradient-to-br ${active.backdropTone} border border-neutral-300/80 p-7 flex flex-col justify-between shadow-sm transition-all duration-500 ease-out ${
                entered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-600">
                <span>{active.detailLabel}</span>
                <span>JPG</span>
              </div>
            </div>

            {/* Front Layer: Oversized Vehicle PNG Placeholder (z-20, slides RIGHT above JPG) */}
            <div
              key={`scooter-${active.slug}`}
              className={`relative z-20 sm:absolute sm:bottom-2 sm:left-0 w-80 sm:w-[440px] xl:w-[480px] h-56 sm:h-60 bg-white/95 backdrop-blur-xs border border-neutral-300 shadow-xl p-7 flex flex-col justify-between pointer-events-none transition-all duration-500 ease-out ${
                entered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400">
                <span>Vehicle Cutout</span>
                <span>PNG</span>
              </div>
              <div>
                <p className="text-xl font-medium text-neutral-800">{active.vehicleLabel}</p>
                <p className="text-xs text-neutral-500 mt-1">{active.subtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}