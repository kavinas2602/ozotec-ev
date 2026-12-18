"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const MILESTONES = [
  {
    year: "2002",
    title: "An engineering beginning",
    description:
      "Founded by K. Barathan, Ozotec began its journey in technology and engineering.",
  },
  {
    year: "2018",
    title: "A new direction in mobility",
    description:
      "Ozotec turned its engineering experience towards electric vehicles.",
  },
  {
    year: "2020",
    title: "Flio takes to the road",
    description:
      "The first Flio brought the company's electric mobility vision to riders.",
  },
  {
    year: "2024",
    title: "The arrival of Bheem",
    description:
      "Bheem joined the journey, with a focus on practical everyday utility.",
  },
];

export default function AboutPage() {
  const [activeYear, setActiveYear] = useState("2002");

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white text-[#5C6955] antialiased`}
    >
      {/* 1. Hero Band */}
      <section className="w-full bg-[#EEF2EB] pt-14 pb-10 sm:pt-20 sm:pb-12 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="mb-4 block text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                ABOUT OZOTEC
              </span>

              <h1 className="mb-5 text-[48px] leading-[1.06] tracking-[-0.03em] sm:text-[62px] lg:text-[68px]">
                <span className="block font-medium text-[#1C2520]">
                  Innovation to
                </span>
                <span className="block font-medium tracking-[-0.025em] text-[#627D5E]">
                  Serve Society
                </span>
              </h1>

              <p className="mb-8 max-w-[490px] text-[15.5px] font-normal leading-[1.65] text-[#5C6955] sm:text-[16.5px]">
                Meaningful innovation makes everyday life better. That belief
                guides our work in electric mobility, for the people who ride
                with us and the communities they serve.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/vehicles"
                  className="inline-flex items-center justify-center rounded-full bg-[#1F3B2B] px-6 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#162C20]"
                >
                  Explore our vehicles
                </Link>
                <a
                  href="#our-story"
                  className="text-[13.5px] font-medium text-[#224130] transition hover:underline"
                >
                  Discover our story
                </a>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="relative flex flex-col items-center lg:col-span-6">
              <div className="relative flex w-full max-w-[500px] items-center justify-center pt-6 pb-4">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-2 select-none text-[46px] font-semibold tracking-[0.04em] uppercase text-[#B9C8B4]/65 sm:text-[58px]"
                >
                  PURPOSE
                </span>
                <div className="flex h-[320px] w-[320px] items-center justify-center rounded-full bg-[#DCE5D7] sm:h-[370px] sm:w-[370px]">
                  <img
                    src="/images/ozotec-purpose-scooter.png"
                    alt="Ozotec electric scooter"
                    className="h-auto w-[88%] max-w-[360px] object-contain drop-shadow-[0_18px_28px_rgba(28,37,32,0.14)]"
                  />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2.5 text-[12.5px] text-[#5C6955]">
                <span className="h-[1px] w-4 bg-[#7B8A76]" />
                <span>Built around everyday life.</span>
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#DCE3D8] pt-5 text-[12.5px] text-[#5C6955] sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <svg
                className="h-4 w-4 text-[#4B634E]"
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
              <span>Rooted in Tamil Nadu</span>
            </div>

            <div className="flex items-center gap-2 sm:justify-center">
              <svg
                className="h-4 w-4 text-[#4B634E]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
              <span>Engineered for Indian roads</span>
            </div>

            <div className="flex items-center gap-2 sm:justify-end">
              <svg
                className="h-4 w-4 text-[#4B634E]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <span>Inspired by people</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story & Timeline */}
      <section id="our-story" className="w-full bg-white py-16 sm:py-24 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                OUR STORY
              </span>
              <h2 className="mb-5 text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-[#1C2520] sm:text-[44px]">
                An engineering spirit.
                <br />
                An everyday purpose.
              </h2>

              <div className="space-y-4 text-[14.5px] leading-[1.68] text-[#5C6955]">
                <p>
                  Founded in 2002 by K. Barathan, Ozotec began with technology
                  and engineering. Experience in telecom and textile engineering
                  shaped a practical approach to solving everyday challenges.
                </p>
                <p>
                  In 2018, that journey turned towards electric mobility. Today,
                  research, engineering and a customer-first approach continue to
                  shape how we develop vehicles for everyday journeys and
                  working lives.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-[22px] border border-[#E4E9E2] bg-[#F6F8F4]">
                <img
                  src="/images/ozotec-heritage-story.jpg"
                  alt="From Ozotec's journey in engineering and innovation"
                  className="h-[280px] w-full object-cover sm:h-[340px]"
                />
              </div>
              <p className="mt-2.5 text-[12px] text-[#6E7B68]">
                From Ozotec's journey in engineering and innovation.
              </p>
            </div>
          </div>

          {/* 4-Step Timeline */}
          <div className="mt-14 border-t border-[#E6ECE3] pt-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {MILESTONES.map((item) => {
                const isSelected = activeYear === item.year;
                return (
                  <button
                    key={item.year}
                    type="button"
                    onClick={() => setActiveYear(item.year)}
                    className="group text-left transition focus:outline-none"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <span
                        className={`text-[15px] font-semibold transition ${
                          isSelected ? "text-[#1F3B2B]" : "text-[#4F5D49]"
                        }`}
                      >
                        {item.year}
                      </span>
                      <span className="h-[1px] flex-1 bg-[#DCE3D8]" />
                      <span
                        className={`h-2 w-2 rounded-full transition ${
                          isSelected ? "bg-[#1F3B2B] scale-125" : "bg-[#627D5E]"
                        }`}
                      />
                    </div>
                    <h3 className="mb-1.5 text-[15.5px] font-semibold text-[#1C2520] group-hover:text-[#1F3B2B]">
                      {item.title}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-[#5C6955]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. What Drives Us */}
      <section className="w-full border-t border-[#E6ECE3] bg-[#F7F9F5] py-16 sm:py-20 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                WHAT DRIVES US
              </span>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1C2520] sm:text-[42px]">
                A purpose behind every decision.
              </h2>
            </div>
           <p className="max-w-[380px] text-[13px] leading-[1.6] text-[#5C6955] text-left text-balance">
  Three simple principles keep our work connected to the people and places it is
  meant to serve.
</p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Sustainability first - Leaf Icon */}
            <div className="rounded-[20px] border border-[#E2E8DF] bg-white p-7">
              <div className="mb-6 text-[#3B5B3E]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-[#1C2520]">
                Sustainability first
              </h3>
              <p className="text-[13.5px] leading-[1.64] text-[#5C6955]">
                We work towards lower-emission mobility and encourage more
                sustainable choices in how people move.
              </p>
            </div>

            {/* Innovation with purpose */}
            <div className="rounded-[20px] border border-[#E2E8DF] bg-white p-7">
              <div className="mb-6 text-[#3B5B3E]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-[#1C2520]">
                Innovation with purpose
              </h3>
              <p className="text-[13.5px] leading-[1.64] text-[#5C6955]">
                We keep exploring technology that makes the riding and ownership
                experience more useful, thoughtful and practical.
              </p>
            </div>

            {/* People at the centre - Heart Handshake Icon */}
            <div className="rounded-[20px] border border-[#E2E8DF] bg-white p-7">
              <div className="mb-6 text-[#3B5B3E]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m18 15-2-2"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m15 18-2-2"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-[#1C2520]">
                People at the centre
              </h3>
              <p className="text-[13.5px] leading-[1.64] text-[#5C6955]">
                Riders' needs, safety and satisfaction inform our decisions,
                from product development to the support that follows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Approach (Dark Forest Card) */}
      <section className="w-full bg-white py-16 sm:py-20 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="rounded-[28px] bg-[#213B2C] p-8 text-white sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <span className="mb-3 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9DB3A4]">
                    OUR APPROACH
                  </span>
                  <h2 className="mb-5 text-[36px] font-medium leading-[1.1] tracking-[-0.025em] text-white sm:text-[44px]">
                    Built in India.
                    <br />
                    Made for everyday needs.
                  </h2>
                  <p className="mb-8 max-w-[450px] text-[14px] leading-[1.68] text-[#C4D2C8]">
                    From development to manufacturing, our focus is a practical
                    electric vehicle for Indian roads. We bring research,
                    engineering and an understanding of riders together in the
                    products we build.
                  </p>
                </div>

                <div>
                  <Link
                    href="/ownership"
                    className="inline-block border-b border-white/60 pb-1 text-[13px] font-medium text-white transition hover:border-white"
                  >
                    Get to know electric ownership
                  </Link>
                </div>
              </div>

              <div className="divide-y divide-white/15 lg:col-span-6">
                <div className="pb-6">
                  <span className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#9DB3A4]">
                    RESEARCH
                  </span>
                  <h3 className="mb-1 text-[16.5px] font-semibold text-white">
                    Start with a useful question.
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#C4D2C8]">
                    Understand the journeys and needs a vehicle has to serve.
                  </p>
                </div>

                <div className="py-6">
                  <span className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#9DB3A4]">
                    ENGINEERING
                  </span>
                  <h3 className="mb-1 text-[16.5px] font-semibold text-white">
                    Give ideas a practical form.
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#C4D2C8]">
                    Connect technology with performance and everyday utility.
                  </p>
                </div>

                <div className="pt-6">
                  <span className="mb-1.5 block text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#9DB3A4]">
                    MANUFACTURING
                  </span>
                  <h3 className="mb-1 text-[16.5px] font-semibold text-white">
                    Bring the vision to the road.
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#C4D2C8]">
                    Build electric vehicles around the realities of Indian use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Leadership */}
      <section className="w-full bg-white pt-4 pb-16 sm:pb-20 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                OUR LEADERSHIP
              </span>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1C2520] sm:text-[42px]">
                People behind the purpose.
              </h2>
            </div>
            <p className="max-w-[320px] text-[13px] leading-[1.6] text-[#5C6955] md:text-right">
              Meet the leadership guiding Ozotec's journey in technology,
              engineering and electric mobility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="flex items-center gap-4 rounded-[20px] border border-[#E4E9E2] bg-white p-4">
              <img
                src="/images/leader-barathan.jpg"
                alt="Barathan K"
                className="h-20 w-20 shrink-0 rounded-[14px] object-cover"
              />
              <div>
                <h3 className="text-[15.5px] font-semibold text-[#1C2520]">
                  Barathan K
                </h3>
                <p className="text-[12.5px] text-[#5C6955]">Founder & CEO</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-[20px] border border-[#E4E9E2] bg-white p-4">
              <img
                src="/images/leader-padmavathi.jpg"
                alt="Padmavathi B"
                className="h-20 w-20 shrink-0 rounded-[14px] object-cover"
              />
              <div>
                <h3 className="text-[15.5px] font-semibold text-[#1C2520]">
                  Padmavathi B
                </h3>
                <p className="text-[12.5px] text-[#5C6955]">Joint Director</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-[20px] border border-[#E4E9E2] bg-white p-4">
              <img
                src="/images/leader-monish.jpg"
                alt="Monish Kumar J"
                className="h-20 w-20 shrink-0 rounded-[14px] object-cover"
              />
              <div>
                <h3 className="text-[15.5px] font-semibold text-[#1C2520]">
                  Monish Kumar J
                </h3>
                <p className="text-[12.5px] text-[#5C6955]">Joint Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Let's Move Forward CTA Band */}
      <section className="w-full border-t border-[#E4E9E2] bg-[#EEF2EB] py-12 sm:py-14 lg:px-20">
        <div className="w-full px-6 sm:px-10 lg:px-0">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                LET'S MOVE FORWARD
              </span>
              <h2 className="mb-1.5 text-[30px] font-medium tracking-[-0.025em] text-[#1C2520] sm:text-[36px]">
                Find your place in the journey.
              </h2>
              <p className="text-[13.5px] text-[#5C6955]">
                Explore an electric ride for your day, or help bring Ozotec to
                more riders and businesses.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/vehicles"
                className="inline-flex items-center justify-center rounded-full bg-[#1F3B2B] px-6 py-3 text-[13px] font-semibold text-white transition hover:bg-[#162C20]"
              >
                Find your Ozotec
              </Link>
              <Link
                href="/dealership"
                className="inline-flex items-center justify-center rounded-full border border-[#C9D3C5] bg-white px-6 py-3 text-[13px] font-semibold text-[#224130] transition hover:bg-[#F6F8F4]"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}