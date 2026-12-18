'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  Zap,
  Gauge,
  HelpCircle,
  X,
} from 'lucide-react';
import TestRideBanner from '@/app/_components/TestRideBanner';

export type VehicleCategory = 'all' | 'everyday' | 'utility';

export interface VehicleCardItem {
  slug: string;
  name: string;
  watermark: string;
  category: Exclude<VehicleCategory, 'all'>;
  badge: string;
  tagline: string;
  range: string;
  topSpeed: string;
  image: string;
  colors: { name: string; hex: string }[];
}

const FILTER_TABS: { id: VehicleCategory; label: string }[] = [
  { id: 'all', label: 'All vehicles' },
  { id: 'everyday', label: 'Everyday' },
  { id: 'utility', label: 'Utility' },
];

export default function VehiclesClient({
  vehicles,
}: {
  vehicles: VehicleCardItem[];
}) {
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompare, setSelectedCompare] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return vehicles.filter((v) => {
      const matchesCategory =
        activeCategory === 'all' || v.category === activeCategory;
      const matchesSearch =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.tagline.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [vehicles, activeCategory, searchQuery]);

  const scooterVehicles = useMemo(
    () => filteredVehicles.filter((v) => v.category === 'everyday'),
    [filteredVehicles]
  );

  const utilityVehicles = useMemo(
    () => filteredVehicles.filter((v) => v.category === 'utility'),
    [filteredVehicles]
  );

  const comparedVehicles = useMemo(
    () => vehicles.filter((v) => selectedCompare.includes(v.slug)),
    [vehicles, selectedCompare]
  );

  const toggleCompare = (slug: string) => {
    setSelectedCompare((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const renderVehicleCard = (vehicle: VehicleCardItem) => {
    const isSelected = selectedCompare.includes(vehicle.slug);

    return (
      <article
        key={vehicle.slug}
        className="group flex flex-col shrink-0 w-[82vw] max-w-[340px] snap-start md:w-auto md:max-w-none rounded-2xl border border-neutral-200 bg-white overflow-hidden transition-colors hover:border-[#1F4532]/40"
      >
        {/* Image Stage */}
        <div className="relative h-56 sm:h-60 bg-[#F3F6F1] flex items-center justify-center overflow-hidden p-5">
          <span className="absolute top-4 left-4 z-10 rounded-full border border-neutral-200/80 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4E6455]">
            {vehicle.badge}
          </span>

          <span
            aria-hidden="true"
            className="absolute bottom-2 left-1/2 -translate-x-1/2 text-5xl sm:text-6xl font-bold tracking-[0.12em] text-[#1F4532]/[0.06] select-none pointer-events-none whitespace-nowrap"
          >
            {vehicle.watermark}
          </span>

          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="relative z-[1] h-full w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        {/* Card Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-xl font-semibold tracking-tight text-neutral-950 truncate">
                {vehicle.name}
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                {vehicle.tagline}
              </p>
            </div>

            {/* Color Dots */}
            <div className="flex items-center gap-1.5 pt-1.5 shrink-0">
              {vehicle.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="h-3 w-3 rounded-full border border-neutral-300"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {/* Specs */}
          <div className="mt-5 grid grid-cols-2 border-t border-neutral-100 pt-4">
            <div className="pr-3">
              <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Zap className="w-3.5 h-3.5 shrink-0 text-[#4E6455]" />
                IDC range*
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-950">
                {vehicle.range}
              </p>
            </div>

            <div className="pl-3 border-l border-neutral-100">
              <p className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Gauge className="w-3.5 h-3.5 shrink-0 text-[#4E6455]" />
                Top speed*
              </p>
              <p className="mt-1 text-sm font-semibold text-neutral-950">
                {vehicle.topSpeed}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="text-xs text-neutral-500 underline underline-offset-4 hover:text-[#1F4532] transition-colors"
            >
              View pricing &amp; configurations
            </Link>
          </div>

          {/* Bottom Action Row */}
          <div className="mt-auto pt-5 flex flex-wrap items-center justify-between gap-3">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="inline-flex items-center justify-center rounded-full bg-[#1F4532] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#173627] transition-colors whitespace-nowrap"
            >
              Explore {vehicle.name}
            </Link>

            <label className="inline-flex items-center gap-2 text-sm text-neutral-600 cursor-pointer select-none hover:text-neutral-950 whitespace-nowrap">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => toggleCompare(vehicle.slug)}
                className="h-4 w-4 rounded border-neutral-300 accent-[#1F4532] cursor-pointer"
              />
              Compare
            </label>
          </div>
        </div>
      </article>
    );
  };

  const renderMobileRow = (title: string, items: VehicleCardItem[]) => {
    if (items.length === 0) return null;

    return (
      <div className="space-y-3">
        <h2 className="text-lg font-semibold tracking-tight text-neutral-950">
          {title}
        </h2>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(renderVehicleCard)}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-12 pb-16">
        {/* Header */}
        <header className="max-w-3xl mb-8 sm:mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4E6455] mb-3 sm:mb-4">
            Find your Ozotec
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-neutral-950">
            A different ride.
            <span className="block text-[#4E6455] mt-1">
              The same electric spirit.
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-500">
            For daily commutes, busy working days, and everything in between.
          </p>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200/80">
          {/* Category Pills (scrolls cleanly on tiny phones) */}
          <div className="inline-flex max-w-full overflow-x-auto items-center p-1 rounded-full bg-[#F3F6F1] border border-neutral-200/80 self-start">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1F4532] text-white'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search & Compare */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search models"
                aria-label="Search models"
                className="w-full sm:w-56 pl-10 pr-4 py-2 rounded-full border border-neutral-200 bg-white text-base sm:text-sm text-neutral-950 placeholder:text-neutral-400 focus:outline-none focus:border-[#1F4532] transition-colors"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCompareModal(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-neutral-200 bg-white text-sm font-medium text-neutral-950 hover:border-[#1F4532] hover:text-[#1F4532] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              Compare models
              {selectedCompare.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-[#1F4532] text-white text-[11px]">
                  {selectedCompare.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Result Count */}
        <p className="mt-5 mb-6 text-sm text-neutral-500">
          {filteredVehicles.length}{' '}
          {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'} to explore
        </p>

        {/* Vehicle Cards */}
        {filteredVehicles.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-[#F3F6F1]/50 py-16 px-6 text-center">
            <p className="text-base font-medium text-neutral-950">
              {vehicles.length === 0
                ? 'No vehicles are available right now.'
                : 'No models match your search.'}
            </p>
            {vehicles.length > 0 && (
              <>
                <p className="mt-1 text-sm text-neutral-500">
                  Try clearing your filter or searching for another name.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('all');
                    setSearchQuery('');
                  }}
                  className="mt-5 rounded-full bg-[#1F4532] text-white px-5 py-2 text-sm font-medium hover:bg-[#173627] transition-colors cursor-pointer"
                >
                  Reset filters
                </button>
              </>
            )}
          </div>
        ) : (
          <>
            {/* Mobile: Swipeable rows (Scooters first, Utilities second) */}
            <div className="md:hidden space-y-8">
              {activeCategory === 'all' ? (
                <>
                  {renderMobileRow('Scooters', scooterVehicles)}
                  {renderMobileRow('Utilities', utilityVehicles)}
                </>
              ) : (
                renderMobileRow(
                  activeCategory === 'everyday' ? 'Scooters' : 'Utilities',
                  filteredVehicles
                )
              )}
            </div>

            {/* Desktop: Responsive grid */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map(renderVehicleCard)}
            </div>
          </>
        )}

        {/* Brochure Disclaimer */}
        <p className="mt-12 text-xs leading-relaxed text-neutral-500 max-w-4xl">
          Specifications are manufacturer brochure figures for the stated
          configurations. IDC range is a test-cycle figure; actual range varies
          with load, speed, terrain, weather and battery condition. Confirm the
          final variant, equipment and availability with Ozotec.
        </p>

        {/* Still Finding Your Fit Banner */}
        <section className="mt-10 rounded-2xl border border-neutral-200/80 bg-[#F3F6F1] px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4">
            <HelpCircle className="w-6 h-6 text-[#4E6455] shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <h2 className="text-base font-semibold text-neutral-950">
                Still finding your fit?
              </h2>
              <p className="mt-0.5 text-sm text-neutral-600">
                Tell us about your daily ride. We&apos;ll help you choose.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#1F4532] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#173627] transition-colors whitespace-nowrap self-start sm:self-center shrink-0"
          >
            Help me choose
          </Link>
        </section>

        {/* Reused Test Ride Banner */}
        <div className="mt-10">
          <TestRideBanner />
        </div>
      </div>

      {/* Compare Modal */}
      {showCompareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-neutral-200 p-5 sm:p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-100">
              <h2 className="text-lg font-semibold text-neutral-950">
                Compare models
              </h2>
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                aria-label="Close compare modal"
                className="p-1.5 rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-950 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {comparedVehicles.length < 2 ? (
              <p className="py-10 text-center text-sm text-neutral-500">
                Select at least 2 vehicles using the &ldquo;Compare&rdquo;
                checkbox on any card to see them side by side.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-200 text-left">
                      <th className="py-3 pr-4 font-medium text-neutral-500">
                        Spec
                      </th>
                      {comparedVehicles.map((v) => (
                        <th
                          key={v.slug}
                          className="py-3 px-4 font-semibold text-neutral-950 whitespace-nowrap"
                        >
                          {v.name}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    <tr>
                      <td className="py-3 pr-4 text-neutral-500">Category</td>
                      {comparedVehicles.map((v) => (
                        <td
                          key={v.slug}
                          className="py-3 px-4 capitalize text-neutral-950 whitespace-nowrap"
                        >
                          {v.category}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-neutral-500">IDC range*</td>
                      {comparedVehicles.map((v) => (
                        <td
                          key={v.slug}
                          className="py-3 px-4 text-neutral-950 whitespace-nowrap"
                        >
                          {v.range}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="py-3 pr-4 text-neutral-500">Top speed*</td>
                      {comparedVehicles.map((v) => (
                        <td
                          key={v.slug}
                          className="py-3 px-4 text-neutral-950 whitespace-nowrap"
                        >
                          {v.topSpeed}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              {selectedCompare.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedCompare([])}
                  className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-600 hover:text-neutral-950 cursor-pointer"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowCompareModal(false)}
                className="rounded-full bg-[#1F4532] px-5 py-2 text-sm font-medium text-white hover:bg-[#173627] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}