"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type LocationCategory = "Showrooms" | "Service" | "Charging" | "Office";

interface LocationItem {
  id: string;
  category: LocationCategory;
  cityTag: string;
  name: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  phone: string;
  mapQuery: string;
}

const LOCATIONS: LocationItem[] = [
  {
    id: "ozotec-hq",
    category: "Office",
    cityTag: "KARUMATHAMPATTI",
    name: "Ozotec company office",
    addressLine1: "99G, Ozotec Street, Karumathampatti, Tamil Nadu",
    addressLine2: "641659",
    cityStatePin: "Karumathampatti, Tamil Nadu 641659",
    phone: "+91 99437 55556",
    mapQuery: "99G, Ozotec Street, Karumathampatti, Tamil Nadu 641659",
  },
  {
    id: "coimbatore-showroom",
    category: "Showrooms",
    cityTag: "COIMBATORE",
    name: "Ozotec Experience Showroom — Avinashi Road",
    addressLine1: "Avinashi Road, Peelamedu",
    addressLine2: "Coimbatore, Tamil Nadu 641004",
    cityStatePin: "Coimbatore, Tamil Nadu 641004",
    phone: "+91 99437 55556",
    mapQuery: "Peelamedu, Avinashi Road, Coimbatore, Tamil Nadu 641004",
  },
  {
    id: "chennai-showroom",
    category: "Showrooms",
    cityTag: "CHENNAI",
    name: "Ozotec Showroom & Hub — Guindy",
    addressLine1: "SIDCO Industrial Estate, Guindy",
    addressLine2: "Chennai, Tamil Nadu 600032",
    cityStatePin: "Chennai, Tamil Nadu 600032",
    phone: "+91 99437 55556",
    mapQuery: "Guindy, Chennai, Tamil Nadu 600032",
  },
  {
    id: "coimbatore-service",
    category: "Service",
    cityTag: "KARUMATHAMPATTI",
    name: "Ozotec Authorised Service Centre",
    addressLine1: "99G, Ozotec Street, Karumathampatti",
    addressLine2: "Coimbatore District, Tamil Nadu 641659",
    cityStatePin: "Karumathampatti, Tamil Nadu 641659",
    phone: "+91 99437 55556",
    mapQuery: "Karumathampatti, Tamil Nadu 641659",
  },
  {
    id: "salem-charging",
    category: "Charging",
    cityTag: "SALEM",
    name: "Ozotec Fast Charging Point — Salem",
    addressLine1: "NH-544 Bypass Junction, Kondalampatti",
    addressLine2: "Salem, Tamil Nadu 636010",
    cityStatePin: "Salem, Tamil Nadu 636010",
    phone: "+91 99437 55556",
    mapQuery: "Kondalampatti, Salem, Tamil Nadu 636010",
  },
];

const FILTER_TABS: ("All locations" | LocationCategory)[] = [
  "All locations",
  "Showrooms",
  "Service",
  "Charging",
  "Office",
];

export default function ContactPage() {
  const [searchInput, setSearchInput] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "All locations" | LocationCategory
  >("All locations");
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    LOCATIONS[0].id
  );
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const normalizedQuery = appliedQuery.trim().toLowerCase();

  const filteredLocations = LOCATIONS.filter((loc) => {
    const matchesCategory =
      activeFilter === "All locations" || loc.category === activeFilter;
    const matchesSearch =
      !normalizedQuery ||
      loc.name.toLowerCase().includes(normalizedQuery) ||
      loc.addressLine1.toLowerCase().includes(normalizedQuery) ||
      loc.cityStatePin.toLowerCase().includes(normalizedQuery) ||
      loc.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const activeLocation =
    filteredLocations.find((l) => l.id === selectedLocationId) ||
    filteredLocations[0] ||
    LOCATIONS[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedQuery(searchInput);
  };

  const handleFilterClick = (tab: "All locations" | LocationCategory) => {
    setActiveFilter(tab);
    const nextMatch = LOCATIONS.find(
      (loc) =>
        (tab === "All locations" || loc.category === tab) &&
        (!normalizedQuery ||
          loc.name.toLowerCase().includes(normalizedQuery) ||
          loc.cityStatePin.toLowerCase().includes(normalizedQuery))
    );
    if (nextMatch) {
      setSelectedLocationId(nextMatch.id);
    }
  };

  const scrollToFinder = () => {
    document
      .getElementById("location-finder")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const getCategoryIcon = (category: LocationCategory) => {
    switch (category) {
      case "Office":
        return (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        );
      case "Showrooms":
        return (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
        );
      case "Service":
        return (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
            />
          </svg>
        );
      case "Charging":
        return (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 10V3L4 14h7v7l9-11h-7z"
            />
          </svg>
        );
    }
  };

  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeLocation.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    activeLocation.mapQuery
  )}`;

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-[#F3F4F6] text-neutral-600 antialiased`}
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-14 pb-24 sm:px-6 lg:px-8">
        {/* 1. Header Section */}
        <AnimatedContent
          distance={30}
          direction="vertical"
          duration={0.65}
          className="mb-9"
        >
          <header>
            <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-black/60">
              LET&apos;S CONNECT
            </span>

            <h1 className="mb-4 text-[42px] leading-[1.08] tracking-[-0.03em] sm:text-[56px] lg:text-[64px]">
              <SplitText
                text="Your electric journey."
                className="block font-medium text-black"
                delay={30}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
              <SplitText
                text="A personal connection."
                className="block font-medium tracking-[-0.025em] text-neutral-500"
                delay={40}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
            </h1>

            <p className="max-w-[540px] text-[15px] leading-[1.6] text-neutral-600 sm:text-[16px]">
              Find a place to connect with Ozotec, or ask our team to help with
              your next step.
            </p>
          </header>
        </AnimatedContent>

        {/* 2. Top Notice Banner */}
        <div className="mb-7 flex items-center gap-3 rounded-2xl bg-neutral-200/80 px-5 py-3.5 text-[12.5px] text-neutral-700">
          <svg
            className="h-4 w-4 shrink-0 text-black"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>
            Browse Ozotec offices, showrooms, service centres and charging
            points across Tamil Nadu. Please call before visiting.
          </span>
        </div>

        {/* 3. Main Split Finder & Google Maps Container */}
        <AnimatedContent distance={35} direction="vertical" duration={0.7}>
          <section
            id="location-finder"
            className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] lg:grid-cols-12"
          >
            {/* Left Column: Search, Filters & Location List */}
            <div className="flex flex-col justify-between bg-white p-6 sm:p-8 lg:col-span-6">
              <div>
                <h2 className="mb-4 text-[16px] font-semibold tracking-[-0.01em] text-black">
                  Find a place to connect
                </h2>

                {/* Search Input + Button */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="mb-4 flex items-center gap-2.5"
                >
                  <div className="flex flex-1 items-center rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 transition focus-within:bg-neutral-200/80">
                    <svg
                      className="mr-2.5 h-4 w-4 shrink-0 text-black"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => {
                        setSearchInput(e.target.value);
                        if (e.target.value === "") setAppliedQuery("");
                      }}
                      placeholder="City, PIN code or location"
                      aria-label="Search city, PIN code or location"
                      className="w-full bg-transparent text-[13.5px] text-black outline-none placeholder:text-neutral-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-xl bg-black px-5 py-2.5 text-[13.5px] font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Search
                  </button>
                </form>

                {/* Filter Pills */}
                <div className="mb-6 flex flex-wrap items-center gap-2">
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => handleFilterClick(tab)}
                        className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition ${
                          isActive
                            ? "bg-black text-white"
                            : "bg-[#F3F4F6] text-neutral-700 hover:bg-neutral-200 hover:text-black"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Location Count */}
                <p className="mb-3 text-[12px] font-medium text-neutral-600">
                  {filteredLocations.length}{" "}
                  {filteredLocations.length === 1
                    ? "location available"
                    : "locations available"}
                </p>

                {/* Location Cards List */}
                <div className="max-h-[380px] space-y-3 overflow-y-auto pr-1">
                  {filteredLocations.length > 0 ? (
                    filteredLocations.map((loc) => {
                      const isSelected = activeLocation.id === loc.id;
                      return (
                        <div
                          key={loc.id}
                          onClick={() => setSelectedLocationId(loc.id)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              setSelectedLocationId(loc.id);
                            }
                          }}
                          className={`cursor-pointer rounded-2xl p-5 transition-all ${
                            isSelected
                              ? "bg-neutral-950 text-white shadow-sm"
                              : "bg-[#F3F4F6] text-neutral-700 hover:bg-neutral-200/80"
                          }`}
                        >
                          <div
                            className={`mb-2 flex items-center gap-1.5 text-[11.5px] font-medium ${
                              isSelected ? "text-white/70" : "text-neutral-600"
                            }`}
                          >
                            <span>{getCategoryIcon(loc.category)}</span>
                            <span>{loc.category}</span>
                          </div>

                          <h3
                            className={`mb-1.5 text-[16px] font-semibold ${
                              isSelected ? "text-white" : "text-black"
                            }`}
                          >
                            {loc.name}
                          </h3>

                          <div
                            className={`mb-4 space-y-0.5 text-[13px] leading-[1.55] ${
                              isSelected ? "text-white/80" : "text-neutral-600"
                            }`}
                          >
                            <p>{loc.addressLine1}</p>
                            <p>{loc.addressLine2}</p>
                            <p
                              className={`pt-1 ${
                                isSelected ? "text-white/60" : "text-neutral-500"
                              }`}
                            >
                              {loc.cityStatePin}
                            </p>
                          </div>

                          <div
                            className={`flex items-center gap-5 pt-3 text-[12.5px] font-semibold ${
                              isSelected ? "text-white" : "text-black"
                            }`}
                          >
                            <a
                              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                                loc.mapQuery
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 hover:underline"
                            >
                              <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                />
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                              </svg>
                              Get directions
                            </a>

                            <a
                              href={`tel:${loc.phone.replace(/\s+/g, "")}`}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 hover:underline"
                            >
                              <svg
                                className="h-3.5 w-3.5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                />
                              </svg>
                              Call
                            </a>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="rounded-2xl bg-[#F3F4F6] p-6 text-[13.5px] text-neutral-600">
                      No locations matched “{appliedQuery}”.{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setSearchInput("");
                          setAppliedQuery("");
                          setActiveFilter("All locations");
                        }}
                        className="cursor-pointer font-semibold text-black underline"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Callback Box inside Left Panel */}
              <div className="mt-6 flex items-start gap-3.5 rounded-2xl bg-[#F3F4F6] p-4">
                <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-black">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.9}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[13.5px] font-semibold text-black">
                    Looking for a showroom or service?
                  </h3>
                  <p className="mt-0.5 mb-2 text-[12.5px] leading-[1.55] text-neutral-600">
                    Our team can help confirm a suitable location and
                    appointment.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCallbackSubmitted(false);
                      setIsCallbackOpen(true);
                    }}
                    className="cursor-pointer text-[12.5px] font-semibold text-black underline decoration-black/40 underline-offset-4 hover:opacity-70"
                  >
                    Request a callback
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Google Maps + Floating Location Detail Card */}
            <div className="relative flex min-h-[540px] flex-col justify-between bg-neutral-200 p-5 sm:p-6 lg:col-span-6">
              <iframe
                key={activeLocation.id}
                title={`Google Map for ${activeLocation.name}`}
                src={googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 grayscale contrast-110"
              />

              {/* Top-Left Floating Pill */}
              <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-medium text-black shadow-sm backdrop-blur-xs">
                <svg
                  className="h-3.5 w-3.5 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>Location overview</span>
              </div>

              {/* Bottom Floating Card */}
              <div className="relative z-10 mt-auto rounded-2xl bg-white/98 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.12)] backdrop-blur-xs">
                <span className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                  {activeLocation.category.toUpperCase()} ·{" "}
                  {activeLocation.cityTag}
                </span>

                <h3 className="mb-1.5 text-[19px] font-semibold tracking-[-0.015em] text-black">
                  {activeLocation.name}
                </h3>

                <p className="mb-5 text-[13px] leading-[1.55] text-neutral-600">
                  {activeLocation.addressLine1} {activeLocation.addressLine2}
                  <br />
                  {activeLocation.cityStatePin}
                </p>

                <a
                  href={googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-[13.5px] font-semibold text-white transition hover:bg-neutral-800"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Get directions
                </a>

                <p className="mt-3 text-[11.5px] text-neutral-500">
                  Interactive Google Maps view. Click Get directions for
                  turn-by-turn navigation.
                </p>
              </div>
            </div>
          </section>
        </AnimatedContent>

        {/* 4. Bottom Conversation Strip */}
        <AnimatedContent distance={25} direction="vertical" duration={0.6}>
          <section className="mt-7 flex flex-col justify-between gap-4 rounded-2xl bg-white px-6 py-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:px-8">
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F3F4F6] text-black">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-[15px] font-semibold text-black">
                  A conversation is a good place to start.
                </h2>
                <p className="text-[13px] text-neutral-600">
                  Ask about a test ride, service support or a location near you.
                </p>
              </div>
            </div>

            <a
              href="tel:+919943755556"
              className="inline-flex w-fit items-center justify-center rounded-full bg-black px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-neutral-800"
            >
              +91 99437 55556
            </a>
          </section>
        </AnimatedContent>

        {/* 5. Test Ride Banner Section */}
        <AnimatedContent distance={35} direction="vertical" duration={0.7}>
          <section className="relative mt-10 overflow-hidden rounded-[28px] bg-neutral-950 px-8 pt-12 pb-12 text-white sm:px-14 sm:py-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-[22%] hidden h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-white/[0.08] md:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-[16%] hidden h-[480px] w-[480px] -translate-y-1/2 rounded-full border border-white/[0.06] md:block"
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="pointer-events-none absolute top-1/2 right-8 h-48 w-48 -translate-y-1/2 text-white/[0.06] sm:right-14 sm:h-64 sm:w-64"
            >
              <path d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z" />
            </svg>

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-white/60">
                  LESS WONDERING. MORE WANDERING.
                </span>

                <h2 className="mb-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[46px] lg:text-[50px]">
                  <SplitText
                    text="Your next chapter starts with a test ride."
                    className="block"
                    delay={25}
                    duration={0.55}
                    ease="power3.out"
                    threshold={0.15}
                    textAlign="left"
                  />
                </h2>

                <p className="mb-8 max-w-[440px] text-[14.5px] leading-[1.6] text-white/80 sm:text-[15.5px]">
                  Meet your Ozotec. Take it for a spin. Make it your own.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/test-ride"
                    className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-[13.5px] font-semibold text-black transition hover:bg-neutral-200"
                  >
                    Book a test ride
                  </Link>

                  <button
                    type="button"
                    onClick={scrollToFinder}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white/10 px-6 py-3 text-[13.5px] font-medium text-white transition hover:bg-white/20"
                  >
                    <svg
                      className="h-4 w-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.9}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Find Ozotec
                  </button>
                </div>
              </div>

              <div className="flex justify-center lg:col-span-5 lg:justify-end">
                <img
                  src="/images/ozotec-purpose-scooter.png"
                  alt="Ozotec electric scooter"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-auto w-[230px] object-contain grayscale contrast-110 drop-shadow-[0_22px_32px_rgba(0,0,0,0.5)] sm:w-[270px] lg:-my-10 lg:w-[295px]"
                />
              </div>
            </div>
          </section>
        </AnimatedContent>
      </div>

      {/* Callback Request Modal */}
      {isCallbackOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-[440px] rounded-[24px] bg-white p-7 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                REQUEST A CALLBACK
              </span>
              <button
                type="button"
                onClick={() => setIsCallbackOpen(false)}
                className="cursor-pointer rounded-full p-1.5 text-neutral-500 hover:bg-[#F3F4F6] hover:text-black"
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            {callbackSubmitted ? (
              <div className="rounded-2xl bg-[#F3F4F6] p-5 text-[13.5px] text-black">
                <p className="mb-1 font-semibold">Callback request noted</p>
                <p className="mb-4 text-[12.5px] text-neutral-600">
                  Our team will reach out shortly to help confirm a showroom or
                  service appointment near you.
                </p>
                <button
                  type="button"
                  onClick={() => setIsCallbackOpen(false)}
                  className="cursor-pointer rounded-full bg-black px-5 py-2 text-[12.5px] font-semibold text-white hover:bg-neutral-800"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setCallbackSubmitted(true);
                }}
                className="space-y-4"
              >
                <h3 className="text-[20px] font-medium tracking-[-0.02em] text-black">
                  Connect with our team
                </h3>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-black">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-[13.5px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-black">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-[13.5px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[12px] font-semibold text-black">
                    City or PIN Code
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Coimbatore 641659"
                    className="w-full rounded-xl bg-[#F3F4F6] px-3.5 py-2.5 text-[13.5px] text-black placeholder:text-neutral-400 outline-none focus:bg-neutral-200/80"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCallbackOpen(false)}
                    className="cursor-pointer rounded-full bg-[#F3F4F6] px-5 py-2.5 text-[12.5px] font-semibold text-black hover:bg-neutral-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-full bg-black px-5 py-2.5 text-[12.5px] font-semibold text-white hover:bg-neutral-800"
                  >
                    Submit request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}