'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Phone, Search, ChevronRight, X } from 'lucide-react';
import type { VehicleCardItem } from '@/app/vehicles/page.tsx';
import TestRideModal from '@/components/test-ride/TestRideModal';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Button } from './ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from './ui/sheet';
import Modelmenu from './Modelmenu';

const NAV_LINKS = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'Ownership', href: '/ownership' },
  { label: 'About us', href: '/about' },
  { label: 'Support', href: '/support' },
  { label: 'FAQs', href: '/faqs' },
];

const STATIC_SEARCH_ITEMS = [
  { title: 'Compare Models', category: 'Tool', href: '/compare' },
  { title: 'Pricing & On-Road Cost', category: 'Page', href: '/pricing' },
  { title: 'Book a Test Ride', category: 'Action', href: '/test-ride' },
  { title: 'Find an Ozotec Dealer', category: 'Locations', href: '/findozo' },
  { title: 'Ownership & Warranty', category: 'Page', href: '/ownership' },
  { title: 'FAQs & Support', category: 'Help', href: '/faqs' },
];

export default function Navbar({ vehicles }: { vehicles: VehicleCardItem[] }) {
  const pathname = usePathname();
  const router = useRouter();

  const [vehiclesOpen, setVehiclesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [testRideOpen, setTestRideOpen] = useState(false);

  const closeTimer = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const searchItems = useMemo(
    () => [
      ...vehicles.map((v) => ({
        title: v.name,
        category: 'Vehicle',
        href: `/vehicles/${v.slug}`,
      })),
      ...STATIC_SEARCH_ITEMS,
    ],
    [vehicles]
  );

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const openMegaMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setSearchOpen(false);
    setVehiclesOpen(true);
  };

  const closeMegaMenuWithDelay = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      setVehiclesOpen(false);
    }, 120);
  };

  const closeMegaMenuImmediately = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setVehiclesOpen(false);
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setVehiclesOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [searchOpen]);

  const filteredResults = searchQuery.trim()
    ? searchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : searchItems.slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (filteredResults.length > 0) {
      router.push(filteredResults[0].href);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* 1. TOP GREEN UTILITY BAR */}
      <div className="w-full bg-[#1F4532] text-white text-xs">
        <div className="flex h-9 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="truncate font-medium tracking-wide text-white/95">
            Innovation to Serve Society
          </span>

          <div className="hidden shrink-0 items-center gap-5 sm:flex lg:gap-6 text-white/90">
            <Link
              href="/findozo"
              className={`hover:text-white transition-colors ${
                isActive('/findozo')
                  ? 'underline underline-offset-4 font-semibold text-white'
                  : ''
              }`}
            >
              Find Ozotec
            </Link>
            <Link
              href="/partner"
              className={`whitespace-nowrap transition-colors hover:text-white ${
                isActive('/partner')
                  ? 'font-semibold text-white underline underline-offset-4'
                  : ''
              }`}
            >
              For business
            </Link>
            <a
              href="tel:+919943755556"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>+91 99437 55556</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:border-neutral-800 dark:bg-neutral-950 transition-colors">
        <nav className="relative flex h-16 w-full items-center justify-between gap-3 px-4 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
          {/* LEFT: Ozotec EV Brand Logo */}
          <Link
            href="/"
            onMouseEnter={closeMegaMenuImmediately}
            className="flex shrink-0 items-center"
          >
            <Image
              src="/images/brand/logo(ozo).png"
              alt="Ozotec EV"
              width={140}
              height={36}
              priority
              className="h-8 w-auto object-contain sm:h-9 dark:brightness-0 dark:invert"
            />
          </Link>

          {/* RIGHT: Desktop Links + Search + Theme Toggle + CTA + Sheet Trigger */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-4 lg:gap-5 xl:gap-7 text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {/* Hover Zone 1: Vehicles Trigger */}
            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={closeMegaMenuWithDelay}
              className="hidden h-20 shrink-0 items-center lg:flex"
            >
              <Link
                href="/vehicles"
                onClick={closeMegaMenuImmediately}
                className={`group relative inline-flex h-20 shrink-0 items-center whitespace-nowrap transition-colors ${
                  vehiclesOpen || isActive('/vehicles')
                    ? 'font-semibold text-[#1F4532] dark:text-emerald-400'
                    : 'hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                <span>Vehicles</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-[#1F4532] dark:bg-emerald-400 transition-transform duration-200 ${
                    isActive('/vehicles')
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            </div>

            {/* Standard Desktop Links */}
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={closeMegaMenuImmediately}
                  className={`group relative hidden h-20 shrink-0 items-center whitespace-nowrap transition-colors lg:inline-flex ${
                    active
                      ? 'font-semibold text-[#1F4532] dark:text-emerald-400'
                      : 'hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2.5px] origin-left bg-[#1F4532] dark:bg-emerald-400 transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Search (Desktop inline, Mobile safe overlay) */}
            <div ref={searchContainerRef} className="relative shrink-0">
              {!searchOpen ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Search"
                  className="text-neutral-700 hover:text-neutral-950 dark:text-white dark:hover:text-white dark:hover:bg-white/10"
                  onMouseEnter={closeMegaMenuImmediately}
                  onClick={() => {
                    closeMegaMenuImmediately();
                    setSearchOpen(true);
                  }}
                >
                  <Search className="h-4 w-4 stroke-[2.2]" />
                </Button>
              ) : (
                <form
                  onSubmit={handleSearchSubmit}
                  className="fixed left-4 right-4 top-[calc(36px+12px)] z-50 flex h-10 items-center rounded-full border border-neutral-300 bg-white px-3.5 shadow-lg focus-within:border-[#1F4532] dark:border-neutral-700 dark:bg-neutral-900 dark:focus-within:border-emerald-400 sm:static sm:left-auto sm:right-auto sm:top-auto sm:w-56 sm:rounded-none sm:bg-neutral-50 sm:shadow-none sm:focus-within:bg-white dark:sm:bg-neutral-900 dark:sm:focus-within:bg-neutral-950 lg:w-52 xl:w-64 transition-colors"
                >
                  <Search className="mr-2 h-4 w-4 shrink-0 text-neutral-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search models, pricing..."
                    className="text-neutral-700 hover:text-neutral-950 dark:text-white dark:hover:text-white dark:hover:bg-white/10"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="ml-1 shrink-0 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              {/* Live Search Results Popover */}
              {searchOpen && (
                <div className="fixed left-4 right-4 top-[calc(36px+56px)] z-50 border border-neutral-200 bg-white py-2 shadow-xl dark:border-neutral-800 dark:bg-neutral-900 sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80">
                  <p className="px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {searchQuery.trim() ? 'Matching Results' : 'Quick Links'}
                  </p>
                  {filteredResults.length > 0 ? (
                    <ul className="max-h-72 overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800">
                      {filteredResults.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800"
                          >
                            <span className="truncate font-medium text-neutral-900 dark:text-neutral-100">
                              {item.title}
                            </span>
                            <span className="shrink-0 text-[10px] uppercase tracking-wider text-neutral-400">
                              {item.category}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3.5 py-4 text-xs text-neutral-500 dark:text-neutral-400">
                      No matches for &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Device-Aware Light / Dark Mode Toggle */}
            <div className="shrink-0">
              <ThemeToggle />
            </div>

            {/* Primary CTA Button (Opens Test Ride Popup) */}
            <Button
              type="button"
              className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full px-5 sm:inline-flex xl:px-6"
              style={{ borderRadius: '9999px' }}
              onMouseEnter={closeMegaMenuImmediately}
              onClick={() => {
                closeMegaMenuImmediately();
                setSearchOpen(false);
                setTestRideOpen(true);
              }}
            >
              Book Test Ride
            </Button>

            {/* Mobile & Tablet Slide-Out Drawer (Shadcn Sheet) */}
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="shrink-0 lg:hidden"
                  />
                }
              >
                <Menu className="h-6 w-6 stroke-[2]" />
              </SheetTrigger>

              <SheetContent
                side="right"
                className="flex flex-col justify-between p-0 w-[min(100vw,360px)] bg-white dark:bg-neutral-950"
              >
                <div className="overflow-y-auto">
                  <SheetHeader className="flex h-16 items-start justify-center border-b border-neutral-200 dark:border-neutral-800 px-6 sm:h-20">
                    <SheetTitle className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                      Menu
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="divide-y divide-neutral-100 dark:divide-neutral-800 px-6 py-4 text-base font-medium text-neutral-900 dark:text-neutral-100">
                    {[
                      { label: 'Vehicles', href: '/vehicles' },
                      { label: 'Pricing', href: '/pricing' },
                      { label: 'Ownership', href: '/ownership' },
                      { label: 'Compare Models', href: '/compare' },
                      { label: 'About us', href: '/about' },
                      { label: 'Support', href: '/support' },
                      { label: 'FAQs', href: '/faqs' },
                      { label: 'Feedback', href: '/feedback' },
                    ].map((item) => {
                      const active = isActive(item.href);
                      return (
                        <SheetClose
                          key={item.href}
                          nativeButton={false}
                          render={
                            <Link
                              href={item.href}
                              className={`flex items-center justify-between py-3.5 transition-colors ${
                                active
                                  ? 'border-l-2 border-[#1F4532] pl-3 font-semibold text-[#1F4532] dark:border-emerald-400 dark:text-emerald-400'
                                  : 'hover:text-[#1F4532] dark:hover:text-emerald-400'
                              }`}
                            />
                          }
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-4 w-4 shrink-0 text-neutral-400" />
                        </SheetClose>
                      );
                    })}
                  </nav>

                  <div className="space-y-3 px-6 pb-6 pt-2 text-sm text-neutral-600 dark:text-neutral-400">
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/findozo"
                          className="block hover:text-[#1F4532] dark:hover:text-emerald-400"
                        />
                      }
                    >
                      Find Ozotec
                    </SheetClose>
                    <SheetClose
                      nativeButton={false}
                      render={
                        <Link
                          href="/partner"
                          className="block hover:text-[#1F4532] dark:hover:text-emerald-400"
                        />
                      }
                    >
                      For business
                    </SheetClose>
                    <a
                      href="tel:+919943755556"
                      className="flex items-center gap-2 pt-1 font-medium text-[#1F4532] dark:text-emerald-400"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      <span>+91 99437 55556</span>
                    </a>
                  </div>
                </div>

                <div className="border-t border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
                  <SheetClose
                    render={
                      <button
                        type="button"
                        onClick={() => setTestRideOpen(true)}
                        className="inline-flex h-10 w-full cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#1F4532] px-6 text-sm font-medium text-white hover:bg-[#173627] transition-colors"
                      />
                    }
                  >
                    Request Test Ride
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>

        {/* Hover Zone 2: Desktop Mega-Menu Dropdown (floating, no layout shift) */}
        <div
          onMouseEnter={openMegaMenu}
          onMouseLeave={closeMegaMenuWithDelay}
          aria-hidden={!vehiclesOpen}
          className={`absolute left-0 right-0 top-full z-30 hidden lg:grid transition-[grid-template-rows,opacity,transform] duration-300 ease-out ${
            vehiclesOpen
              ? 'pointer-events-auto grid-rows-[1fr] translate-y-0 opacity-100'
              : 'pointer-events-none grid-rows-[0fr] -translate-y-2 opacity-0'
          }`}
        >
          <div className="overflow-hidden border-b border-neutral-200 bg-white shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
            <Modelmenu vehicles={vehicles} onClose={closeMegaMenuImmediately} />
          </div>
        </div>
      </header>

      {/* Reusable Book a Test Ride Popup */}
      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        vehicles={vehicles}
      />
    </>
  );
}