'use client';

import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Link from 'next/link';
import { X } from 'lucide-react';

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  open: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  accentColor?: string;
  closeOnClickAway?: boolean;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  open,
  onClose,
  position = 'right',
  colors = ['#E5E7EB', '#111111'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  accentColor = '#000000',
  closeOnClickAway = true,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      if (!panel) return;

      const preLayers = preContainer
        ? (Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[])
        : [];
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, force3D: true });
    });
    return () => ctx.revert();
  }, [position]);

  const playOpen = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const itemEls = Array.from(panel.querySelectorAll('.sm-panel-itemLabel')) as HTMLElement[];
    const numberEls = Array.from(panel.querySelectorAll('.sm-panel-num')) as HTMLElement[];
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const offscreen = position === 'left' ? -100 : 100;

    if (itemEls.length) gsap.set(itemEls, { yPercent: 115, force3D: true });
    if (numberEls.length) gsap.set(numberEls, { opacity: 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 16, opacity: 0, force3D: true });

    const tl = gsap.timeline({ defaults: { force3D: true } });

    layers.forEach((el, i) => {
      tl.to(
        el,
        { xPercent: 0, duration: 0.38, ease: 'power4.out' },
        i * 0.05
      );
    });

    const panelStart = layers.length ? (layers.length - 1) * 0.05 + 0.06 : 0;
    tl.to(
      panel,
      { xPercent: 0, duration: 0.48, ease: 'power4.out' },
      panelStart
    );

    if (itemEls.length) {
      tl.to(
        itemEls,
        {
          yPercent: 0,
          duration: 0.55,
          ease: 'power4.out',
          stagger: { each: 0.04, from: 'start' },
        },
        panelStart + 0.08
      );
    }

    if (numberEls.length) {
      tl.to(
        numberEls,
        { opacity: 1, duration: 0.35, ease: 'power2.out', stagger: 0.035 },
        panelStart + 0.14
      );
    }

    if (socialTitle) {
      tl.to(socialTitle, { opacity: 1, duration: 0.3, ease: 'power2.out' }, panelStart + 0.2);
    }

    if (socialLinks.length) {
      tl.to(
        socialLinks,
        { y: 0, opacity: 1, duration: 0.35, ease: 'power3.out', stagger: 0.04 },
        panelStart + 0.22
      );
    }

    openTlRef.current = tl;
  }, [position]);

  const playClose = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    openTlRef.current?.kill();
    closeTweenRef.current?.kill();

    const offscreen = position === 'left' ? -100 : 100;
    closeTweenRef.current = gsap.to([...layers, panel], {
      xPercent: offscreen,
      duration: 0.26,
      ease: 'power3.in',
      force3D: true,
      overwrite: 'auto',
    });
  }, [position]);

  React.useEffect(() => {
    if (open) {
      playOpen();
    } else {
      playClose();
    }
  }, [open, playOpen, playClose]);

  React.useEffect(() => {
    if (!closeOnClickAway || !open) return;
    const handleOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [closeOnClickAway, open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-200 ${
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!open}
      style={{ ['--sm-accent' as any]: accentColor }}
    >
      {/* Solid semi-transparent backdrop (no heavy blur = zero desktop lag) */}
      <div className="absolute inset-0 bg-black/35" />

      {/* GSAP Pre-Layers */}
      <div
        ref={preLayersRef}
        className={`pointer-events-none absolute top-0 bottom-0 w-full overflow-hidden sm:w-[420px] ${
          position === 'left' ? 'left-0' : 'right-0'
        }`}
        aria-hidden="true"
      >
        {colors.slice(0, 2).map((c, i) => (
          <div
            key={i}
            className="sm-prelayer absolute inset-0 transform-gpu will-change-transform"
            style={{ background: c }}
          />
        ))}
      </div>

      {/* Main White Panel */}
      <aside
        ref={panelRef}
        className={`absolute top-0 bottom-0 flex w-full transform-gpu flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl will-change-transform sm:w-[420px] sm:p-8 ${
          position === 'left' ? 'left-0' : 'right-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-black/10 pb-5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Navigation
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#F3F4F6] text-black transition-colors hover:bg-black hover:text-white"
          >
            <X className="h-4 w-4 stroke-[2.2]" />
          </button>
        </div>

        <ul className="my-8 flex flex-col gap-3" role="list">
          {items.map((it, idx) => (
            <li key={it.label + idx} className="overflow-hidden leading-none">
              <Link
                href={it.link}
                onClick={onClose}
                aria-label={it.ariaLabel}
                className="group inline-flex items-start gap-3 py-1 text-3xl font-medium tracking-[-0.03em] text-black transition-opacity hover:opacity-60 sm:text-4xl"
              >
                <span className="sm-panel-itemLabel inline-block transform-gpu will-change-transform">
                  {it.label}
                </span>
                {displayItemNumbering && (
                  <span className="sm-panel-num mt-1 text-xs font-semibold text-neutral-400">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {displaySocials && socialItems.length > 0 && (
          <div className="border-t border-black/10 pt-6">
            <h3 className="sm-socials-title mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400">
              Connect
            </h3>
            <ul className="flex flex-wrap items-center gap-5">
              {socialItems.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-socials-link text-sm font-medium text-black hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
};

export default StaggeredMenu;