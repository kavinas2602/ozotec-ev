"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";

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

  // Slide-over Support Request Drawer State
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [requestForm, setRequestForm] = useState({
    vehicle: "Help me choose",
    pinCode: "",
    message: "",
    fullName: "",
    phone: "",
    email: "",
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/faqs?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/faqs");
    }
  };

  const openSupportDrawer = () => {
    setSubmitted(false);
    setStep(1);
    setIsDrawerOpen(true);
  };

  const closeSupportDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white text-[#5C6955] antialiased`}
    >
      {/* Full-Width Hero Section */}
      <section className="w-full bg-[#EEF2EB] py-16 sm:py-20 lg:py-24">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-7">
              <span className="mb-4 block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                OZOTEC SUPPORT
              </span>

              <h1 className="mb-5 text-[48px] leading-[1.06] tracking-[-0.03em] sm:text-[62px] lg:text-[70px]">
                <span className="block font-medium text-[#1D2823]">
                  Here for you.
                </span>
                <span className="block font-medium tracking-[-0.025em] text-[#627D5E]">
                  Every step of the ride.
                </span>
              </h1>

              <p className="mb-8 max-w-[600px] text-[16.5px] font-normal leading-[1.6] text-[#5C6955] sm:text-[18px]">
                From your first charge to everyday care, find a helpful answer
                or a person who can guide you.
              </p>

              {/* Wide Search Pill */}
              <form
                onSubmit={handleSearch}
                className="mb-4 flex w-full max-w-[680px] items-center rounded-full border border-[#DCE2D9] bg-white p-2 pl-5 shadow-[0_3px_14px_rgba(29,40,35,0.04)]"
              >
                <svg
                  className="mr-3 h-5 w-5 shrink-0 text-[#7B8776]"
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
                  className="flex-1 bg-transparent text-[15px] text-[#1D2823] outline-none placeholder:text-[#84907F]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#1F3B2B] px-7 py-3 text-[13.5px] font-semibold text-white transition hover:bg-[#162C20]"
                >
                  Search
                </button>
              </form>

              {/* Popular Links */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13.5px] text-[#6B7865]">
                <span>Popular:</span>
                {[
                  { label: "Charging at home", q: "charging" },
                  { label: "Range", q: "range" },
                  { label: "Warranty", q: "warranty" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={`/faqs?q=${encodeURIComponent(item.q)}`}
                    className="text-[#4F5D49] underline decoration-[#9AA696] underline-offset-4 transition hover:text-[#1D2823]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Conversation Card */}
            <div className="lg:col-span-5">
              <div className="flex min-h-[430px] w-full flex-col justify-between rounded-[28px] border border-[#E2E7DF] bg-white p-8 shadow-[0_12px_32px_rgba(29,40,35,0.04)] sm:p-10">
                <div>
                  <div className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-[#EDF2EA] text-[#224130]">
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

                  <h2 className="mb-2.5 text-[24px] font-semibold tracking-[-0.015em] text-[#1D2823] sm:text-[26px]">
                    A conversation can help.
                  </h2>
                  <p className="mb-7 max-w-[460px] text-[14px] leading-[1.62] text-[#5C6955]">
                    Reach the Ozotec team for a vehicle question, purchase
                    guidance or help with ownership.
                  </p>
                </div>

                <div className="divide-y divide-[#ECEFEA] border-t border-[#ECEFEA] pt-1">
                  <a
                    href="tel:+919943755556"
                    className="group flex items-center gap-3.5 py-4 transition"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#4B634E]"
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
                      <span className="block text-[12px] text-[#7B8776]">
                        Call Ozotec
                      </span>
                      <span className="text-[14px] font-semibold text-[#1D2823] group-hover:underline">
                        +91 99437 55556
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:support@ozotecev.com"
                    className="group flex items-center gap-3.5 pt-4 transition"
                  >
                    <svg
                      className="h-4 w-4 shrink-0 text-[#4B634E]"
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
                      <span className="block text-[12px] text-[#7B8776]">
                        Email support
                      </span>
                      <span className="text-[14px] font-semibold text-[#1D2823] group-hover:underline">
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
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-3 block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                START HERE
              </span>
              <h2 className="text-[38px] font-medium tracking-[-0.025em] text-[#1D2823] sm:text-[46px]">
                A little guidance goes a long way.
              </h2>
            </div>

            <Link
              href="/faqs"
              className="text-[14px] font-semibold text-[#224130] transition hover:underline"
            >
              Browse all FAQs
            </Link>
          </div>

          {/* 4 Larger Cards Grid -> Navigate to /faqs?q=... */}
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/faqs?q=charging"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] bg-white p-8 text-left transition hover:border-[#C9D4C5] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#4B634E]">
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
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-[#1D2823]">
                  Charging & range
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-[#5C6955]">
                  Home charging, everyday range and getting the most from your
                  ride.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#224130] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=battery"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] bg-white p-8 text-left transition hover:border-[#C9D4C5] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#4B634E]">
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
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-[#1D2823]">
                  Battery care
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-[#5C6955]">
                  Practical guidance on storage, routine care and battery
                  health.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#224130] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=service"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] bg-white p-8 text-left transition hover:border-[#C9D4C5] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#4B634E]">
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
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-[#1D2823]">
                  Service & troubleshooting
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-[#5C6955]">
                  Understand a vehicle concern and find the right next step.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#224130] group-hover:underline">
                Find answers
              </span>
            </Link>

            <Link
              href="/faqs?q=warranty"
              className="group flex min-h-[290px] flex-col justify-between rounded-[24px] border border-[#E4E9E2] bg-white p-8 text-left transition hover:border-[#C9D4C5] hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-7 text-[#4B634E]">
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
                <h3 className="mb-3 text-[21px] font-semibold tracking-[-0.015em] text-[#1D2823]">
                  Warranty guidance
                </h3>
                <p className="mb-8 text-[14.5px] leading-[1.64] text-[#5C6955]">
                  Know what to check in the coverage issued with your vehicle.
                </p>
              </div>
              <span className="text-[14px] font-semibold text-[#224130] group-hover:underline">
                Find answers
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Common Questions Section (All Accordions Closed Initially) */}
      <section id="faqs-section" className="w-full pt-4 pb-12">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="rounded-[28px] border border-[#E2E8DF] bg-[#F6F8F4] p-8 sm:p-12">
            <div className="mb-8">
              <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                COMMON QUESTIONS
              </span>
              <h2 className="text-[30px] font-medium tracking-[-0.025em] text-[#1D2823] sm:text-[36px]">
                Quick answers before you reach out.
              </h2>
            </div>

            <div className="space-y-3.5">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-[20px] border border-[#E2E8DF] bg-white px-6 py-5 transition-colors hover:border-[#CDD7C9]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-6 text-left"
                    >
                      <span className="text-[16px] font-semibold tracking-[-0.015em] text-[#1D2823] transition-colors group-hover:text-[#234C32] sm:text-[17px]">
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
                          isOpen
                            ? "scale-105 border-[#234C32] bg-[#234C32] text-white shadow-xs"
                            : "border-[#D5DDD1] bg-transparent text-[#3B5B3E] group-hover:border-[#234C32] group-hover:bg-[#F1F3EC]"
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
                        <p className="max-w-[820px] pr-12 text-[14px] leading-[1.65] text-[#5C6955]">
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
      <section className="w-full pt-6 pb-24">
        <div className="w-full px-6 sm:px-12 lg:px-20">
          <div className="grid min-h-[520px] w-full grid-cols-1 overflow-hidden rounded-[28px] border border-[#E2E8DF] lg:grid-cols-12">
            {/* Left Soft Off-White Panel */}
            <div className="flex flex-col justify-center bg-[#F6F8F4] p-10 sm:p-14 lg:col-span-5 lg:p-16">
              <span className="mb-4 block text-[12px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                HELP WITH YOUR VEHICLE
              </span>
              <h2 className="mb-5 text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-[#1D2823] sm:text-[50px]">
                Let's work out
                <br />
                your next step.
              </h2>
              <p className="mb-8 max-w-[400px] text-[15.5px] leading-[1.65] text-[#5C6955]">
                Describe what you need help with. The right model details and a
                clear description make it easier to understand your request.
              </p>

              <div>
                <button
                  type="button"
                  onClick={openSupportDrawer}
                  className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-[#1F3B2B] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#162C20]"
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

              <p className="max-w-[360px] text-[12.5px] leading-[1.6] text-[#6E7B68]">
                You can try the form in this preview. Requests are not sent;
                call or email for assistance.
              </p>
            </div>

            {/* Right Sage-Tinted Checklist Panel */}
            <div className="flex flex-col justify-center bg-[#E8EFE4] p-10 sm:p-14 lg:col-span-7 lg:p-16">
              <h3 className="mb-8 text-[23px] font-semibold tracking-[-0.015em] text-[#1D2823] sm:text-[25px]">
                Useful details to have ready
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#3B5B3E]"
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
                    <h4 className="mb-1 text-[15.5px] font-semibold text-[#1D2823]">
                      Your model and purchase details
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-[#5C6955]">
                      Keep your invoice and warranty information handy when
                      speaking with support.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#3B5B3E]"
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
                    <h4 className="mb-1 text-[15.5px] font-semibold text-[#1D2823]">
                      What you're experiencing
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-[#5C6955]">
                      Explain when it happens and any message displayed on the
                      vehicle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <svg
                    className="mt-1 h-4 w-4 shrink-0 text-[#3B5B3E]"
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
                    <h4 className="mb-1 text-[15.5px] font-semibold text-[#1D2823]">
                      Your location
                    </h4>
                    <p className="text-[14px] leading-[1.62] text-[#5C6955]">
                      Share your city and PIN code so the team can advise on the
                      appropriate service option.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#224130] transition hover:underline"
                >
                  <svg
                    className="h-4 w-4 text-[#3B5B3E]"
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

      {/* Slide-Over Support Request Drawer (Exact Match to image_45ca69.png) */}
     {isDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D2823]/45 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-drawer-title"
          onClick={closeSupportDrawer}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={closeSupportDrawer}
              aria-label="Close support request"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#F4F6F1] text-[#1D2823] transition hover:bg-[#E7ECE2]"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
              {/* Eyebrow & Heading */}
              <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
                EXPLORE THE EXPERIENCE
              </span>
              <h2
                id="support-drawer-title"
                className="mb-1.5 text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1D2823]"
              >
                Talk to our support team
              </h2>
              <p className="mb-5 text-[14px] text-[#5C6955]">
                Tell us a little about your plans. We'll help you find your
                fit.
              </p>

              {/* Test Mode Info Banner */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] bg-[#F3F7EC] px-4 py-3.5 text-[13.5px] leading-[1.5] text-[#4B5849]">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6955]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5 8a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-8V3" />
                </svg>
                <span>
                  Test mode. This form won't send your details or create a
                  real booking.
                </span>
              </div>

              {/* 3-Step Indicator */}
              <div className="mb-7 flex items-center justify-between gap-2">
                {[
                  { id: 1 as const, label: "Your plans" },
                  { id: 2 as const, label: "Your details" },
                  { id: 3 as const, label: "Review" },
                ].map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <div key={s.id} className="flex items-center gap-2">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                          isActive || isDone
                            ? "bg-[#1F3B2B] text-white"
                            : "border border-[#D5DDD1] bg-[#F4F6F1] text-[#5C6955]"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive ? "text-[#1F3B2B]" : "text-[#6D796B]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Submitted Confirmation */}
              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#EDF2EA] text-[#1F3B2B]">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-[22px] font-semibold text-[#1D2823]">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-[#5C6955]">
                    No personal details were saved or sent because this form is
                    in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeSupportDrawer}
                    className="w-full rounded-full bg-[#1F3B2B] px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#162C20]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 3) {
                      setStep((prev) => (prev + 1) as 1 | 2 | 3);
                    } else {
                      setSubmitted(true);
                    }
                  }}
                  className="flex flex-1 flex-col"
                >
                  {/* Step 1: Your plans */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div>
                        <label
                          htmlFor="vehicle-select"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="vehicle-select"
                            value={requestForm.vehicle}
                            onChange={(e) =>
                              setRequestForm({
                                ...requestForm,
                                vehicle: e.target.value,
                              })
                            }
                            className="w-full appearance-none rounded-2xl border border-[#4B634E] bg-white px-4 py-3.5 pr-10 text-[15px] text-[#1D2823] outline-none ring-1 ring-[#4B634E]/20 transition focus:border-[#1F3B2B]"
                          >
                            <option value="Help me choose">
                              Help me choose
                            </option>
                            <option value="Flio">Flio</option>
                            <option value="Flio Pro">Flio Pro</option>
                            <option value="Bheem">Bheem</option>
                            <option value="Bheem Lite">Bheem Lite</option>
                          </select>
                          <svg
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#5C6955]"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="pin-code"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Your PIN code *
                        </label>
                        <input
                          id="pin-code"
                          type="text"
                          required
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={requestForm.pinCode}
                          onChange={(e) =>
                            setRequestForm({
                              ...requestForm,
                              pinCode: e.target.value.replace(/\D/g, ""),
                            })
                          }
                          placeholder="e.g. 641659"
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                        <p className="mt-2 text-[12.5px] text-[#5C6955]">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="help-message"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          How can we help?{" "}
                          <span className="font-normal text-[#6D796B]">
                            optional
                          </span>
                        </label>
                        <textarea
                          id="help-message"
                          rows={4}
                          value={requestForm.message}
                          onChange={(e) =>
                            setRequestForm({
                              ...requestForm,
                              message: e.target.value,
                            })
                          }
                          placeholder="Tell us what you need help with."
                          className="w-full resize-y rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Your details */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Full name *
                        </label>
                        <input
                          id="full-name"
                          type="text"
                          required
                          value={requestForm.fullName}
                          onChange={(e) =>
                            setRequestForm({
                              ...requestForm,
                              fullName: e.target.value,
                            })
                          }
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Phone number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          required
                          value={requestForm.phone}
                          onChange={(e) =>
                            setRequestForm({
                              ...requestForm,
                              phone: e.target.value,
                            })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Email address{" "}
                          <span className="font-normal text-[#6D796B]">
                            optional
                          </span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={requestForm.email}
                          onChange={(e) =>
                            setRequestForm({
                              ...requestForm,
                              email: e.target.value,
                            })
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Review */}
                  {step === 3 && (
                    <div className="space-y-4 rounded-2xl border border-[#E4E9E0] bg-[#F8FAF7] p-5 text-[14px]">
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">Vehicle</span>
                        <span className="font-medium text-[#1D2823]">
                          {requestForm.vehicle}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">PIN code</span>
                        <span className="font-medium text-[#1D2823]">
                          {requestForm.pinCode || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">Name</span>
                        <span className="font-medium text-[#1D2823]">
                          {requestForm.fullName || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">Phone</span>
                        <span className="font-medium text-[#1D2823]">
                          {requestForm.phone || "—"}
                        </span>
                      </div>
                      {requestForm.message && (
                        <div className="pt-1">
                          <span className="mb-1 block text-[#5C6955]">
                            Message
                          </span>
                          <p className="text-[#1D2823]">{requestForm.message}</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bottom Actions */}
                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setStep((prev) => (prev - 1) as 1 | 2 | 3)
                          }
                          className="rounded-full border border-[#DCE2D8] bg-white px-6 py-3.5 text-[14px] font-semibold text-[#1D2823] transition hover:border-[#234C32] hover:bg-[#F7F9F5]"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full rounded-full bg-[#1F3B2B] px-6 py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#162C20]"
                      >
                        {step === 3 ? "Submit preview" : "Continue"}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-[12px] text-[#5C6955]">
                      Preview only · No personal details are saved
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}