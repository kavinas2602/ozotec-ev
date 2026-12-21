"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import SupportFeedbackForm from "@/components/shared/SupportFeedbackForm";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "home-charging",
    question: "How do I charge my Ozotec EV at home?",
    answer:
      "Use the charger supplied or approved for your vehicle and a properly earthed power supply. Ozotec’s guidance for Flio and Bheem specifies a standard 220 V, 15 A, three-pin earthed socket. Check your model’s owner manual and have the charging supply checked by a qualified electrician.",
  },
  {
    id: "battery-longevity",
    question: "How can I help my battery last longer?",
    answer:
      "Follow the charging and servicing instructions in your owner manual. Use a suitable, properly earthed power supply, avoid overloading, and keep up with scheduled inspections.",
  },
  {
    id: "service-interval",
    question: "How often should I service my vehicle?",
    answer:
      "Ozotec’s general FAQ recommends service every three months or 3,000 km, whichever comes first. The schedule can vary by model, so follow the service schedule in your owner manual.",
  },
];

export default function SupportPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/faqs?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/faqs");
    }
  };

  const scrollToSupportForm = () => {
    document
      .getElementById("support-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200`}
    >
      {/* Full-Width Hero Section */}
      <section className="w-full border-b border-[#E1E7DC] dark:border-white/25 bg-[#EEF2EB] dark:bg-black py-16 sm:py-20 lg:py-24 transition-colors duration-200">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <span className="mb-4 block text-[12px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                OZOTEC SUPPORT
              </span>

              <h1 className="mb-5 text-[48px] leading-[1.06] tracking-[-0.03em] sm:text-[62px] lg:text-[70px]">
                <span className="block font-medium text-neutral-950 dark:text-white">
                  Here for you.
                </span>
                <span className="block font-medium tracking-[-0.025em] text-[#1F4532] dark:text-[#52B788]">
                  Every step of the ride.
                </span>
              </h1>

              <p className="mb-8 max-w-[600px] text-[16.5px] font-normal leading-[1.6] text-neutral-600 dark:text-white sm:text-[18px]">
                From your first charge to everyday care, find a helpful answer
                or a person who can guide you.
              </p>

              {/* Wide Search Pill */}
              <form
                onSubmit={handleSearch}
                className="mb-4 flex w-full max-w-[680px] items-center rounded-full border border-[#DCE2D9] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-2 pl-5 shadow-[0_3px_14px_rgba(29,40,35,0.04)] transition focus-within:border-[#1F4532] dark:focus-within:border-[#52B788]"
              >
                <svg
                  className="mr-3 h-5 w-5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try charging, battery or service"
                  aria-label="Search support"
                  className="flex-1 bg-transparent text-[15px] text-neutral-950 dark:text-white outline-none placeholder:text-neutral-400 dark:placeholder:text-white/50"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-7 py-3 text-[13.5px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                >
                  Search
                </button>
              </form>

              {/* Popular Links */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-neutral-500 dark:text-white/80">
                <span>Popular:</span>
                {[
                  { label: "Charging at home", q: "charging" },
                  { label: "Range", q: "range" },
                  { label: "Warranty", q: "warranty" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={`/faqs?q=${encodeURIComponent(item.q)}`}
                    className="text-[#1F4532] dark:text-[#52B788] underline decoration-[#1F4532]/40 dark:decoration-[#52B788]/50 underline-offset-4 transition hover:opacity-80"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Conversation Card */}
            <div className="lg:col-span-5">
              <div className="flex min-h-[430px] w-full flex-col justify-between rounded-[28px] border border-[#E2E7DF] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-8 shadow-[0_12px_32px_rgba(29,40,35,0.04)] sm:p-10">
                <div>
                  <div className="mb-6 grid h-11 w-11 place-items-center rounded-xl border border-transparent dark:border-white/25 bg-[#EDF2EA] dark:bg-black text-[#1F4532] dark:text-[#52B788]">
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
                        d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>

                  <h2 className="mb-2.5 text-[24px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white sm:text-[26px]">
                    A conversation can help.
                  </h2>
                  <p className="mb-7 max-w-[460px] text-[14px] leading-[1.62] text-neutral-600 dark:text-white">
                    Reach the Ozotec team for a vehicle question, purchase
                    guidance or help with ownership.
                  </p>
                </div>

                <div className="divide-y divide-[#ECEFEA] dark:divide-white/20 border-t border-[#ECEFEA] dark:border-white/20 pt-1">
                  <a
                    href="tel:+919943755556"
                    className="group flex items-center gap-3.5 py-4 transition"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <div>
                      <span className="block text-[12px] text-neutral-500 dark:text-white/75">
                        Call Ozotec
                      </span>
                      <span className="text-[14px] font-semibold text-neutral-950 dark:text-white group-hover:underline">
                        +91 99437 55556
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:support@ozotecev.com"
                    className="group flex items-center gap-3.5 pt-4 transition"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <div>
                      <span className="block text-[12px] text-neutral-500 dark:text-white/75">
                        Email support
                      </span>
                      <span className="text-[14px] font-semibold text-neutral-950 dark:text-white group-hover:underline">
                        support@ozotecev.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Start Here Section */}
      <section id="start-here" className="w-full pt-16 pb-14 sm:pt-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block text-[12px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                START HERE
              </span>
              <h2 className="text-[38px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[46px]">
                A little guidance goes a long way.
              </h2>
            </div>

            <Link
              href="/faqs"
              className="text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] transition hover:underline"
            >
              Browse all FAQs
            </Link>
          </div>

          {/* 4 Larger Cards Grid -> Navigate to /faqs?q=... */}
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/faqs?q=charging"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-8 text-left transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <rect x="2" y="7" width="16" height="10" rx="2" />
                    <path
                      d="M22 11v2M10 10l-2 2h3l-1 2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Charging &amp; range
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Home charging, everyday range and getting the most from your
                  ride.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=battery"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-8 text-left transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Battery care
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Practical guidance on storage, routine care and battery
                  health.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=service"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-8 text-left transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Service &amp; troubleshooting
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Understand a vehicle concern and find the right next step.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=warranty"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-8 text-left transition hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Warranty guidance
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Know what to check in the coverage issued with your vehicle.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Find answers
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Common Questions Section (All Accordions Closed Initially) */}
      <section id="faqs-section" className="w-full pt-4 pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#F6F8F4] dark:bg-black p-8 sm:p-12">
            <div className="mb-8">
              <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                COMMON QUESTIONS
              </span>
              <h2 className="text-[30px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[36px]">
                Quick answers before you reach out.
              </h2>
            </div>

            <div className="space-y-3.5">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-[20px] border border-[#E2E8DF] dark:border-white/25 bg-white dark:bg-neutral-950 px-6 py-5 transition-colors hover:border-[#1F4532]/40 dark:hover:border-[#52B788]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 text-left"
                    >
                      <span className="text-[16px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white transition-colors group-hover:text-[#1F4532] dark:group-hover:text-[#52B788] sm:text-[17px]">
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
                          isOpen
                            ? "scale-105 border-[#1F4532] dark:border-[#52B788] bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black shadow-xs"
                            : "border-[#D5DDD1] dark:border-white/30 bg-transparent text-[#1F4532] dark:text-[#52B788] group-hover:border-[#1F4532] dark:group-hover:border-[#52B788] group-hover:bg-[#F1F3EC] dark:group-hover:bg-white/10"
                        }`}
                      >
                        <svg
                          className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${
                            isOpen ? "rotate-180" : "rotate-0"
                          }`}
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                        >
                          <line x1="3.5" y1="8" x2="12.5" y2="8" />
                          <line
                            x1="8"
                            y1="3.5"
                            x2="8"
                            y2="12.5"
                            className={`origin-center transition-all duration-300 ease-out ${
                              isOpen
                                ? "scale-y-0 opacity-0"
                                : "scale-y-100 opacity-100"
                            }`}
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] pt-3.5 opacity-100"
                          : "grid-rows-[0fr] pt-0 opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[820px] pr-12 text-[14px] leading-[1.65] text-neutral-600 dark:text-white/90">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Help With Your Vehicle Two-Tone Box */}
      <section className="w-full pt-6 pb-8">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid min-h-[520px] w-full grid-cols-1 overflow-hidden rounded-[28px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 lg:grid-cols-12">
            {/* Left Panel */}
            <div className="flex flex-col justify-center bg-[#F6F8F4] dark:bg-black p-10 sm:p-14 lg:col-span-5 lg:p-16">
              <span className="mb-4 block text-[12px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                HELP WITH YOUR VEHICLE
              </span>
              <h2 className="mb-5 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-[50px]">
                Let&apos;s work out
                <br />
                your next step.
              </h2>
              <p className="mb-8 max-w-[400px] text-[15.5px] leading-[1.65] text-neutral-600 dark:text-white">
                Describe what you need help with. The right model details and a
                clear description make it easier to understand your request.
              </p>

              <div>
                <button
                  type="button"
                  onClick={scrollToSupportForm}
                  className="mb-5 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1F4532] dark:bg-[#52B788] px-7 py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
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
                      d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  Start a support request
                </button>
              </div>

              <p className="max-w-[360px] text-[12.5px] leading-[1.6] text-neutral-500 dark:text-white/80">
                Fill out the form below and our support team will get back to
                you.
              </p>
            </div>

            {/* Right Checklist Panel */}
            <div className="flex flex-col justify-center border-t border-[#E2E8DF] dark:border-t-2 lg:border-t-0 lg:border-l dark:border-white/25 bg-[#E8EFE4] dark:bg-neutral-950 p-10 sm:p-14 lg:col-span-7 lg:p-16">
              <h3 className="mb-8 text-[23px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white sm:text-[25px]">
                Useful details to have ready
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="mb-1 text-[15.5px] font-semibold text-neutral-950 dark:text-white">
                      Your model and purchase details
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-neutral-600 dark:text-white/90">
                      Keep your invoice and warranty information handy when
                      speaking with support.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="mb-1 text-[15.5px] font-semibold text-neutral-950 dark:text-white">
                      What you&apos;re experiencing
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-neutral-600 dark:text-white/90">
                      Explain when it happens and any message displayed on the
                      vehicle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <div>
                    <h4 className="mb-1 text-[15.5px] font-semibold text-neutral-950 dark:text-white">
                      Your location
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-neutral-600 dark:text-white/90">
                      Share your city and PIN code so the team can advise on the
                      appropriate service option.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#1F4532] dark:text-[#52B788] transition hover:underline"
                >
                  <svg
                    className="h-4 w-4 text-[#1F4532] dark:text-[#52B788]"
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
                  Find Ozotec contact locations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inline Support Form (shared with Feedback page) */}
      <div className="pb-14">
        <SupportFeedbackForm variant="support" />
      </div>
    </main>
  );
}