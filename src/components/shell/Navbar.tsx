'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Phone, Search, X } from 'lucide-react';
import type { VehicleCardItem } from '@/lib/vehicles';
import TestRideModal from '@/components/test-ride/TestRideModal';
import { Button } from './ui/button';
import Modelmenu from './Modelmenu';
import StaggeredMenu from '@/components/reactbits/StaggeredMenu';

const NAV_LINKS = [
  { label: 'Pricing', href: '/pricing' },
  { label: 'Ownership', href: '/ownership' },
  { label: 'About us', href: '/about' },
  { label: 'Support', href: '/support' },
  { label: 'FAQs', href: '/faqs' },
];

const STAGGERED_MENU_LINKS = [
  { label: 'Vehicles', href: '/vehicles' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Ownership', href: '/ownership' },
  { label: 'Compare Models', href: '/compare' },
  { label: 'About us', href: '/about' },
  { label: 'Support', href: '/support' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Feedback', href: '/feedback' },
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
  const [staggeredOpen, setStaggeredOpen] = useState(false);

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
    setStaggeredOpen(false);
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
        setStaggeredOpen(false);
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

  // Lock body scroll while StaggeredMenu is open
  useEffect(() => {
    document.body.style.overflow = staggeredOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [staggeredOpen]);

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
      {/* 1. TOP UTILITY BAR */}
      <div className="w-full bg-black text-white text-xs">
        <div className="flex h-9 w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="truncate font-medium tracking-wide text-white/90">
            Innovation to Serve Society
          </span>

          <div className="hidden shrink-0 items-center gap-5 sm:flex lg:gap-6 text-white/80">
            <Link
              href="/findozo"
              className={`transition-colors hover:text-white ${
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
      <header className="sticky top-0 z-40 w-full border-b border-black/10 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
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
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          {/* RIGHT: Desktop Links + Search + CTA + Corner 3-Line Menu */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-4 lg:gap-5 xl:gap-6 text-sm font-medium text-neutral-600">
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
                    ? 'font-semibold text-black'
                    : 'hover:text-black'
                }`}
              >
                <span>Vehicles</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-black transition-transform duration-200 ${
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
                    active ? 'font-semibold text-black' : 'hover:text-black'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-black transition-transform duration-200 ${
                      active
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Search */}
            <div ref={searchContainerRef} className="relative shrink-0">
              {!searchOpen ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Search"
                  className="text-neutral-700 hover:bg-[#F3F4F6] hover:text-black"
                  onMouseEnter={closeMegaMenuImmediately}
                  onClick={() => {
                    closeMegaMenuImmediately();
                    setStaggeredOpen(false);
                    setSearchOpen(true);
                  }}
                >
                  <Search className="h-4 w-4 stroke-[2.2]" />
                </Button>
              ) : (
                <form
                  onSubmit={handleSearchSubmit}
                  className="fixed left-4 right-4 top-[calc(36px+12px)] z-50 flex h-10 items-center rounded-full bg-[#F3F4F6] px-3.5 shadow-lg focus-within:ring-1 focus-within:ring-black sm:static sm:left-auto sm:right-auto sm:top-auto sm:w-56 sm:shadow-none lg:w-56 xl:w-64 transition-colors"
                >
                  <Search className="mr-2 h-4 w-4 shrink-0 text-neutral-400" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search models, pricing..."
                    className="w-full bg-transparent text-sm text-black placeholder:text-neutral-400 outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="ml-1 shrink-0 text-neutral-400 hover:text-black"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              {/* Live Search Results Popover */}
              {searchOpen && (
                <div className="fixed left-4 right-4 top-[calc(36px+56px)] z-50 rounded-2xl border border-black/10 bg-white py-2 shadow-xl sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-80">
                  <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {searchQuery.trim() ? 'Matching Results' : 'Quick Links'}
                  </p>
                  {filteredResults.length > 0 ? (
                    <ul className="max-h-72 overflow-y-auto divide-y divide-black/5">
                      {filteredResults.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs transition-colors hover:bg-[#F3F4F6]"
                          >
                            <span className="truncate font-medium text-black">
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
                    <p className="px-4 py-4 text-xs text-neutral-500">
                      No matches for &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Primary CTA Button */}
            <Button
              type="button"
              className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-black px-5 text-white hover:bg-neutral-800 sm:inline-flex xl:px-6"
              onMouseEnter={closeMegaMenuImmediately}
              onClick={() => {
                closeMegaMenuImmediately();
                setSearchOpen(false);
                setStaggeredOpen(false);
                setTestRideOpen(true);
              }}
            >
              Book Test Ride
            </Button>

            {/* 3-Line Staggered Menu Trigger (Desktop & Mobile) */}
            <button
              type="button"
              aria-label={staggeredOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={staggeredOpen}
              onMouseEnter={closeMegaMenuImmediately}
              onClick={() => {
                closeMegaMenuImmediately();
                setSearchOpen(false);
                setStaggeredOpen((prev) => !prev);
              }}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#F3F4F6] text-black transition-colors hover:bg-black hover:text-white"
            >
              {staggeredOpen ? (
                <X className="h-4 w-4 stroke-[2.2]" />
              ) : (
                <Menu className="h-4 w-4 stroke-[2.2]" />
              )}
            </button>
          </div>
        </nav>

        {/* Hover Zone 2: Desktop Mega-Menu Dropdown */}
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
          <div className="overflow-hidden border-b border-black/10 bg-white shadow-lg">
            <Modelmenu vehicles={vehicles} onClose={closeMegaMenuImmediately} />
          </div>
        </div>
      </header>

      {/* GSAP StaggeredMenu Panel (Monochrome) */}
      <StaggeredMenu
        open={staggeredOpen}
        onClose={() => setStaggeredOpen(false)}
        position="right"
        colors={['#F3F4F6', '#000000']}
        accentColor="#000000"
        displayItemNumbering={true}
        displaySocials={true}
        items={STAGGERED_MENU_LINKS.map((item) => ({
          label: item.label,
          ariaLabel: `Go to ${item.label}`,
          link: item.href,
        }))}
        socialItems={[
          { label: 'Find Ozotec', link: '/findozo' },
          { label: 'For Business', link: '/partner' },
        ]}
      />

      {/* Reusable Book a Test Ride Popup */}
      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        vehicles={vehicles}
      />
    </>
  );
}