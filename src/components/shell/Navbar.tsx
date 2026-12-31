'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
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

export default function Navbar({ vehicles }: { vehicles: VehicleCardItem[] }) {
  const pathname = usePathname();

  const [vehiclesOpen, setVehiclesOpen] = useState(false);
  const [testRideOpen, setTestRideOpen] = useState(false);
  const [staggeredOpen, setStaggeredOpen] = useState(false);

  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const openMegaMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVehiclesOpen(false);
        setStaggeredOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll while StaggeredMenu is open
  useEffect(() => {
    document.body.style.overflow = staggeredOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [staggeredOpen]);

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

          {/* RIGHT: Desktop Links + CTA + Corner 3-Line Menu */}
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

            {/* Primary CTA Button */}
            <Button
              type="button"
              className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-black px-5 text-white hover:bg-neutral-800 sm:inline-flex xl:px-6"
              onMouseEnter={closeMegaMenuImmediately}
              onClick={() => {
                closeMegaMenuImmediately();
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