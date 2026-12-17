'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Phone, Search, ChevronRight, X } from 'lucide-react';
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

const SEARCH_ITEMS = [
  { title: 'Flio Neo', category: 'Vehicle', href: '/vehicles/flio-neo' },
  { title: 'Flio Pro', category: 'Vehicle', href: '/vehicles/flio-pro' },
  { title: 'Flio Max', category: 'Vehicle', href: '/vehicles/flio-max' },
  { title: 'Bheem', category: 'Vehicle', href: '/vehicles/bheem' },
  { title: 'Bheem 2', category: 'Vehicle', href: '/vehicles/bheem-2' },
  { title: 'Compare Models', category: 'Tool', href: '/compare' },
  { title: 'Pricing & On-Road Cost', category: 'Page', href: '/pricing' },
  { title: 'Request a Test Ride', category: 'Action', href: '/test-ride' },
  { title: 'Find an Ozotec Dealer', category: 'Locations', href: '/find-dealer' },
  { title: 'Ownership & Warranty', category: 'Page', href: '/ownership' },
  { title: 'FAQs & Support', category: 'Help', href: '/faqs' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [vehiclesOpen, setVehiclesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const closeTimer = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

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

  // Focus input when search opens & close on Escape / outside click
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
    ? SEARCH_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : SEARCH_ITEMS.slice(0, 6);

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
      <div className="bg-[#1F4532] text-white text-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <span className="font-medium tracking-wide text-white/95 truncate">
            Innovation to Serve Society
          </span>

          <div className="hidden sm:flex items-center gap-6 text-white/90">
            <Link
              href="/find-dealer"
              className={`hover:text-white transition-colors ${
                isActive('/find-dealer') ? 'underline underline-offset-4 font-semibold text-white' : ''
              }`}
            >
              Find Ozotec
            </Link>
            <Link
              href="/partner"
              className={`hover:text-white transition-colors ${
                isActive('/partner') ? 'underline underline-offset-4 font-semibold text-white' : ''
              }`}
            >
              For business
            </Link>
            <a
              href="tel:+919943755556"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 99437 55556</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN WHITE NAVBAR */}
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
        <nav className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* LEFT: Ozotec EV Brand Logo */}
          <Link
            href="/"
            onMouseEnter={closeMegaMenuImmediately}
            className="flex items-center shrink-0"
          >
            <Image
              src="/images/brand/logo(ozo).png"
              alt="Ozotec EV"
              width={140}
              height={36}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* RIGHT: Desktop Links + Inline Search + CTA + Sheet Trigger */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-7 text-sm font-medium text-neutral-700">
            {/* Hover Zone 1: Vehicles Trigger with Active Underline */}
            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={closeMegaMenuWithDelay}
              className="hidden lg:flex h-20 items-center"
            >
              <Link
                href="/vehicles"
                onClick={closeMegaMenuImmediately}
                className={`group relative h-20 inline-flex items-center transition-colors ${
                  vehiclesOpen || isActive('/vehicles')
                    ? 'text-[#1F4532] font-semibold'
                    : 'hover:text-neutral-950'
                }`}
              >
                <span>Vehicles</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F4532] transition-transform duration-200 origin-left ${
                    isActive('/vehicles')
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            </div>

            {/* Standard Desktop Links with Active Underline */}
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={closeMegaMenuImmediately}
                  className={`group relative hidden lg:inline-flex h-20 items-center transition-colors ${
                    active
                      ? 'text-[#1F4532] font-semibold'
                      : 'hover:text-neutral-950'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F4532] transition-transform duration-200 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}

            {/* Inline Expandable Search Bar (No page redirect on click) */}
            <div ref={searchContainerRef} className="relative">
              {!searchOpen ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Search"
                  onMouseEnter={closeMegaMenuImmediately}
                  onClick={() => {
                    closeMegaMenuImmediately();
                    setSearchOpen(true);
                  }}
                >
                  <Search className="w-4 h-4 stroke-[2.2]" />
                </Button>
              ) : (
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center border border-neutral-300 bg-neutral-50 px-3 h-10 w-56 sm:w-64 focus-within:border-[#1F4532] focus-within:bg-white transition-colors"
                >
                  <Search className="w-4 h-4 text-neutral-400 shrink-0 mr-2" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search models, pricing..."
                    className="w-full bg-transparent text-xs text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Close search"
                    onClick={() => {
                      setSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="text-neutral-400 hover:text-neutral-700 ml-1"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}

              {/* Live Search Results Popover */}
              {searchOpen && (
                <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-neutral-200 shadow-xl py-2 z-50">
                  <p className="px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {searchQuery.trim() ? 'Matching Results' : 'Quick Links'}
                  </p>
                  {filteredResults.length > 0 ? (
                    <ul className="divide-y divide-neutral-100">
                      {filteredResults.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center justify-between px-3.5 py-2.5 text-xs hover:bg-neutral-100 transition-colors"
                          >
                            <span className="font-medium text-neutral-900">
                              {item.title}
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-neutral-400">
                              {item.category}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3.5 py-4 text-xs text-neutral-500">
                      No matches for &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Primary CTA Button */}
            <Button
              className="hidden sm:inline-flex rounded-full px-6"
              style={{ borderRadius: '9999px' }}
              nativeButton={false}
              onMouseEnter={closeMegaMenuImmediately}
              render={<Link href="/test-ride" style={{ borderRadius: '9999px' }} />}
            >
              Request Test Ride
            </Button>

            {/* Mobile & Medium Slide-Out Drawer (Shadcn Sheet) */}
            <Sheet>
              <SheetTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="lg:hidden"
                  />
                }
              >
                <Menu className="w-6 h-6 stroke-[2]" />
              </SheetTrigger>

              <SheetContent side="right" className="flex flex-col justify-between p-0">
                <div>
                  <SheetHeader className="px-6 h-20 border-b border-neutral-200 flex items-start justify-center">
                    <SheetTitle className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                      Menu
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="px-6 py-4 divide-y divide-neutral-100 text-base font-medium text-neutral-900">
                    {[
                      { label: 'Vehicles', href: '/vehicles' },
                      { label: 'Pricing', href: '/pricing' },
                      { label: 'Ownership', href: '/ownership' },
                      { label: 'Compare Models', href: '/compare' },
                      { label: 'About us', href: '/about' },
                      { label: 'Support', href: '/support' },
                      { label: 'FAQs', href: '/faqs' },
                    ].map((item) => {
                      const active = isActive(item.href);
                      return (
                        <SheetClose
                          key={item.href}
                          nativeButton={false}
                          render={
                            <Link
                              href={item.href}
                              className={`py-3.5 flex items-center justify-between transition-colors ${
                                active
                                  ? 'text-[#1F4532] font-semibold border-l-2 border-[#1F4532] pl-3'
                                  : 'hover:text-[#1F4532]'
                              }`}
                            />
                          }
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-4 h-4 text-neutral-400" />
                        </SheetClose>
                      );
                    })}
                  </nav>

                  <div className="px-6 pt-2 pb-6 space-y-3 text-sm text-neutral-600">
                    <SheetClose
                      nativeButton={false}
                      render={<Link href="/find-dealer" className="block hover:text-[#1F4532]" />}
                    >
                      Find Ozotec
                    </SheetClose>
                    <SheetClose
                      nativeButton={false}
                      render={<Link href="/partner" className="block hover:text-[#1F4532]" />}
                    >
                      For business
                    </SheetClose>
                    <a
                      href="tel:+919943755556"
                      className="flex items-center gap-2 text-[#1F4532] font-medium pt-1"
                    >
                      <Phone className="w-4 h-4" />
                      <span>+91 99437 55556</span>
                    </a>
                  </div>
                </div>

                <div className="p-6 border-t border-neutral-200 bg-neutral-50">
                  <SheetClose
                    nativeButton={false}
                    render={
                      <Button
                        className="w-full rounded-full px-6"
                        style={{ borderRadius: '9999px' }}
                        nativeButton={false}
                        render={<Link href="/test-ride" style={{ borderRadius: '9999px' }} />}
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

        {/* Hover Zone 2: Desktop Mega-Menu Dropdown */}
        <div
          onMouseEnter={openMegaMenu}
          onMouseLeave={closeMegaMenuWithDelay}
          aria-hidden={!vehiclesOpen}
          className={`hidden lg:grid transition-[grid-template-rows,opacity,transform] duration-300 ease-out ${
            vehiclesOpen
              ? 'grid-rows-[1fr] opacity-100 translate-y-0 pointer-events-auto'
              : 'grid-rows-[0fr] opacity-0 -translate-y-2 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <Modelmenu onClose={closeMegaMenuImmediately} />
          </div>
        </div>
      </header>
    </>
  );
}