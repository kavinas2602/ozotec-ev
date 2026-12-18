"use client";

import React from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function BusinessPage() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white text-[#5C6955] antialiased`}
    >
      {/* 1. Hero Section */}
      <section className="mx-auto w-full max-w-[1320px] px-6 pt-12 pb-16 sm:px-12 sm:pt-14 sm:pb-20 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <span className="mb-4 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
              THE NEXT OPPORTUNITY IS ELECTRIC
            </span>

            <h1 className="mb-6 text-[46px] leading-[1.06] tracking-[-0.03em] sm:text-[58px] lg:text-[64px]">
              <span className="block font-medium text-[#1D2823]">
                Let's move
              </span>
              <span className="block font-medium tracking-[-0.025em] text-[#5B7553]">
                business forward.
              </span>
            </h1>

            <p className="mb-8 max-w-[490px] text-[15px] leading-[1.68] text-[#5C6955] sm:text-[15.5px]">
              Bring electric mobility to your community. Build a fleet around
              your everyday operations. Find your next chapter with Ozotec.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("partnerships")}
                className="inline-flex items-center justify-center rounded-full bg-[#1F3B2B] px-7 py-3.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(31,59,43,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#162C20]"
              >
                Become a partner
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("fleets")}
                className="inline-flex items-center justify-center rounded-full border border-[#DCE2D8] bg-white px-6 py-3.5 text-[13px] font-semibold text-[#1D2823] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#234C32] hover:bg-[#F7F9F5]"
              >
                Explore fleet solutions
              </button>
            </div>
          </div>

          {/* Right Rounded Sage Card with Watermark + Overlapping Vehicle */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#EBF1E5] p-7 sm:min-h-[430px] sm:p-9">
              {/* Top-left subtle watermark text */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-0 select-none text-[44px] font-semibold leading-[0.94] tracking-[-0.03em] text-[#9EB092]/75 sm:text-[56px]"
              >
                MORE
                <br />
                POSSIBLE.
              </div>

              {/* Centered Bheem Image Overlapping Watermark */}
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pt-10 pl-4 sm:pt-12 sm:pl-6">
                <img
                  src="/images/ozotec-bheem.png"
                  alt="Ozotec Bheem electric utility vehicle"
                  className="h-auto max-h-[290px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(29,40,35,0.14)] sm:max-h-[330px]"
                />
              </div>

              {/* Bottom-left caption */}
              <p className="relative z-20 text-[12.5px] font-medium text-[#5C6955]">
                Built for your next move.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dealership & Service Partnerships */}
      <section
        id="partnerships"
        className="mx-auto w-full max-w-[1320px] scroll-mt-24 px-6 py-14 sm:px-12 sm:py-16 lg:px-16"
      >
        <div className="mb-10 max-w-[780px]">
          <span className="mb-3 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
            GROW SOMETHING THAT MOVES PEOPLE
          </span>

          <h2 className="mb-2.5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#1D2823] sm:text-[42px]">
            Your local knowledge. Our electric ambition.
          </h2>

          <p className="text-[14.5px] leading-[1.6] text-[#5C6955]">
            Start a conversation about bringing Ozotec closer to the riders in
            your community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* Card 1: Dealership Partners (soft sage fill) */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#E1E8DC] bg-[#F1F5EC] p-8 sm:p-11">
            <div>
              {/* Larger Storefront Icon */}
              <div className="mb-6 text-[#64825A]">
                <svg
                  className="h-9 w-9"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9l1.5-5h15L21 9" />
                  <path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
                  <path d="M5 12v8h14v-8" />
                  <path d="M9 20v-4h6v4" />
                </svg>
              </div>

              <span className="mb-3 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                DEALERSHIP PARTNERS
              </span>

              <h3 className="mb-4 text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-[#1D2823] sm:text-[32px]">
                Bring a new choice
                <br />
                to your community.
              </h3>

              <p className="mb-6 max-w-[440px] text-[14px] leading-[1.68] text-[#5C6955]">
                Tell us about your city, business experience, location and
                plans. We'll help you explore the fit and discuss the
                requirements.
              </p>

              <ul className="mb-9 space-y-2.5 text-[13px] text-[#5B7553]">
                {[
                  "Retail and customer experience",
                  "Vehicle enquiries and test rides",
                  "Local market opportunities",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#64825A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link
                href="/contact?type=dealership"
                className="inline-flex items-center justify-center rounded-full bg-[#1F3B2B] px-7 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#162C20]"
              >
                Explore a dealership
              </Link>
            </div>
          </div>

          {/* Card 2: Service Partners (crisp white fill) */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#E2E8DF] bg-white p-8 sm:p-11">
            <div>
              {/* Larger Wrench Icon */}
              <div className="mb-6 text-[#64825A]">
                <svg
                  className="h-9 w-9"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
                </svg>
              </div>

              <span className="mb-3 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                SERVICE PARTNERS
              </span>

              <h3 className="mb-4 text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-[#1D2823] sm:text-[32px]">
                Keep the everyday
                <br />
                moving forward.
              </h3>

              <p className="mb-6 max-w-[440px] text-[14px] leading-[1.68] text-[#5C6955]">
                Have workshop expertise and a customer-first approach? Share
                your capabilities and talk about service partnership
                opportunities.
              </p>

              <ul className="mb-9 space-y-2.5 text-[13px] text-[#5B7553]">
                {[
                  "Technical capability and facilities",
                  "Local rider support",
                  "Service readiness and training needs",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#64825A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Link
                href="/contact?type=service"
                className="inline-flex items-center justify-center rounded-full border border-[#DCE2D8] bg-white px-7 py-3.5 text-[13px] font-semibold text-[#1D2823] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#234C32] hover:bg-[#F7F9F5]"
              >
                Enquire about service partnership
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fleets That Fit Your Operation */}
      <section
        id="fleets"
        className="w-full scroll-mt-24 bg-[#F3F6EF] py-16 sm:py-22"
      >
        <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Oval Visual with Bheem Lite & "WORK DAYS. ELECTRIC WAYS." */}
            <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-6 sm:min-h-[400px]">
              {/* Soft Organic Oval Shape */}
              <div
                aria-hidden="true"
                className="absolute h-[300px] w-[360px] rounded-[54%_46%_48%_52%/52%_48%_52%_48%] bg-[#E2EBDA] sm:h-[360px] sm:w-[460px]"
              />

              {/* Vehicle Image */}
              <img
                src="/images/ozotec-bheem-lite.png"
                alt="Ozotec Bheem Lite utility vehicle"
                className="relative z-10 h-auto max-h-[280px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(29,40,35,0.14)] sm:max-h-[330px]"
              />

              {/* Bottom-Left Sage Display Text */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-0 z-20 select-none text-[32px] font-semibold leading-[0.98] tracking-[-0.025em] text-[#7D9871]/80 sm:bottom-4 sm:text-[42px]"
              >
                WORK DAYS.
                <br />
                ELECTRIC WAYS.
              </div>
            </div>

            {/* Right Fleet Details */}
            <div className="lg:col-span-6">
              <span className="mb-3 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                FLEETS THAT FIT YOUR OPERATION
              </span>

              <h2 className="mb-5 text-[34px] font-medium leading-[1.1] tracking-[-0.025em] text-[#1D2823] sm:text-[44px]">
                Your routes.
                <br />
                Your workload.
                <br />
                Your electric plan.
              </h2>

              <p className="mb-7 max-w-[500px] text-[14.5px] leading-[1.68] text-[#5C6955]">
                From daily deliveries to business travel, the right setup starts
                with your actual operation. Let's look at routes, load,
                charging access and support together.
              </p>

              {/* 2x2 Compact Icon List with Larger Icons */}
              <div className="mb-9 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 text-[13.5px] font-medium text-[#5C6955]">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#64825A]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1"
                    />
                  </svg>
                  <span>Daily distance & payload</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-[#5C6955]">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#64825A]"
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
                  <span>Charging & shift planning</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-[#5C6955]">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#64825A]"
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
                  <span>Service & operating needs</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-[#5C6955]">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#64825A]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <span>Total cost discussions</span>
                </div>
              </div>

              <Link
                href="/contact?type=fleet"
                className="inline-flex items-center justify-center rounded-full bg-[#1F3B2B] px-7 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#162C20]"
              >
                Discuss your fleet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. From an Idea to the Next Step */}
      <section className="mx-auto w-full max-w-[1320px] px-6 pt-16 pb-14 sm:px-12 sm:pt-20 lg:px-16">
        <div className="mb-10">
          <span className="mb-2.5 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
            A CONVERSATION, THEN A CLEAR PLAN
          </span>

          <h2 className="text-[34px] font-medium tracking-[-0.025em] text-[#1D2823] sm:text-[42px]">
            From an idea to the next step.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-[#ECEFEA] pt-9 md:grid-cols-3">
          {/* Step 1 */}
          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] text-[#64825A]">
              <svg
                className="h-6.5 w-6.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 9l1.5-5h15L21 9" />
                <path d="M3 9a3 3 0 006 0 3 3 0 006 0 3 3 0 006 0" />
                <path d="M5 12v8h14v-8" />
              </svg>
            </div>
            <h3 className="mb-2 text-[17px] font-semibold text-[#1D2823]">
              Tell us your plans
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-[#5C6955]">
              Share your city, business profile and the opportunity you see.
            </p>
          </div>

          {/* Step 2 */}
          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] text-[#64825A]">
              <svg
                className="h-6.5 w-6.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="mb-2 text-[17px] font-semibold text-[#1D2823]">
              Find the right fit
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-[#5C6955]">
              Discuss the requirements, local needs and practical questions.
            </p>
          </div>

          {/* Step 3 */}
          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] text-[#64825A]">
              <svg
                className="h-6.5 w-6.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                <path d="M12 22.08V12" />
              </svg>
            </div>
            <h3 className="mb-2 text-[17px] font-semibold text-[#1D2823]">
              Work through the details
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-[#5C6955]">
              Review the proposed terms and next steps with the Ozotec team.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Dark Forest Green Test Ride CTA Banner */}
      <section className="mx-auto w-full max-w-[1320px] px-6 pt-6 pb-20 sm:px-12 lg:px-16">
        <div className="relative overflow-hidden rounded-[24px] bg-[#21432D] px-8 py-12 sm:px-14 sm:py-16">
          {/* Concentric decorative rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-12 h-[440px] w-[440px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-28 h-[310px] w-[310px] -translate-y-1/2 rounded-full border border-white/10"
          />
          {/* Faint Lightning Bolt */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-14 h-56 w-56 -translate-y-1/2 text-white/[0.06]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & Buttons */}
            <div className="lg:col-span-7">
              <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#9AB59E]">
                LESS WONDERING. MORE WANDERING.
              </span>

              <h2 className="mb-4 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>

              <p className="mb-8 text-[14.5px] text-[#C6D5C8]">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/test-ride"
                  className="inline-flex items-center justify-center rounded-full bg-[#F5F7F2] px-7 py-3.5 text-[13px] font-semibold text-[#1D2823] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
                >
                  Book a test ride
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-6 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
                >
                  <svg
                    className="h-5 w-5 text-[#9AB59E]"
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
                </Link>
              </div>
            </div>

            {/* Right Scooter Image */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <img
                src="/images/ozotec-flio-pro-white.png"
                alt="Ozotec Flio Pro in white"
                className="relative z-10 h-auto max-h-[290px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.3)]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}