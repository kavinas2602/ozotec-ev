"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Separator } from "./ui/separator";

const OFFICIAL_MODELS = [
  "Flio Neo",
  "Flio Pro",
  "Flio Max",
  "Bheem Plus Shakthi",
] as const;

export default function Footer() {
  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    vehicle: "Help me choose",
    pinCode: "",
    preferredDate: "",
    fullName: "",
    phone: "",
    email: "",
  });

  const openTestRideModal = () => {
    setStep(1);
    setSubmitted(false);
    setIsTestRideOpen(true);
  };

  const closeTestRideModal = () => {
    setIsTestRideOpen(false);
  };

  return (
    <>
      <footer className="border-t border-black/10 bg-white text-neutral-600">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-14">
          {/* Main Footer Layout */}
          <div className="flex flex-col justify-between gap-12 lg:flex-row">
            {/* Brand Column */}
            <div className="flex flex-col items-center space-y-5 text-center lg:w-5/12 lg:items-start lg:text-left">
              <Link href="/" className="inline-flex items-center">
                <div className="flex h-9 items-center justify-center border border-dashed border-black/25 bg-[#F3F4F6] px-4 text-xs font-medium uppercase tracking-[0.18em] text-black">
                  Ozotec EV Logo
                </div>
              </Link>

              <h2 className="text-2xl font-normal leading-snug text-black sm:text-[28px]">
                Innovation to
                <br />
                Serve Society
              </h2>

              <p className="text-sm text-neutral-500">
                Electric two-wheelers. Made in India.
              </p>
            </div>

            {/* Link Columns: 2 on top, 3rd centered on 2nd row on mobile */}
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-10 text-center lg:w-7/12 lg:justify-between lg:text-left">
              <div className="w-[45%] lg:w-auto">
                <h3 className="mb-4 text-sm font-semibold text-black">Explore</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/vehicles" className="transition-colors hover:text-black">
                      Our vehicles
                    </Link>
                  </li>
                  <li>
                    <Link href="/pricing" className="transition-colors hover:text-black">
                      Pricing &amp; configurations
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="transition-colors hover:text-black">
                      Compare models
                    </Link>
                  </li>
                  <li>
                    <Link href="/savings" className="transition-colors hover:text-black">
                      Savings calculator
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openTestRideModal}
                      className="cursor-pointer transition-colors hover:text-black"
                    >
                      Book a test ride
                    </button>
                  </li>
                </ul>
              </div>

              <div className="w-[45%] lg:w-auto">
                <h3 className="mb-4 text-sm font-semibold text-black">Own electric</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/ownership#charging" className="transition-colors hover:text-black">
                      Charging &amp; range
                    </Link>
                  </li>
                  <li>
                    <Link href="/ownership#warranty" className="transition-colors hover:text-black">
                      Battery &amp; warranty
                    </Link>
                  </li>
                  <li>
                    <Link href="/findozo" className="transition-colors hover:text-black">
                      Find Ozotec
                    </Link>
                  </li>
                  <li>
                    <Link href="/support" className="transition-colors hover:text-black">
                      Support centre
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className="transition-colors hover:text-black">
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="/feedback" className="transition-colors hover:text-black">
                      Feedback
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="w-[45%] lg:w-auto">
                <h3 className="mb-4 text-sm font-semibold text-black">Grow with us</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/about" className="transition-colors hover:text-black">
                      About Ozotec
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner#partnerships" className="transition-colors hover:text-black">
                      Dealerships
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner#fleets" className="transition-colors hover:text-black">
                      Fleet solutions
                    </Link>
                  </li>
                  <li>
                    <a href="mailto:support@ozotecev.com" className="transition-colors hover:text-black">
                      support@ozotecev.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919943755556" className="transition-colors hover:text-black">
                      +91 99437 55556
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Divider & Legal Bar */}
          <Separator className="mt-14 mb-8 bg-black/10" />
          <div className="flex flex-col items-center justify-between gap-5 text-center text-xs text-neutral-500 lg:flex-row lg:text-left">
            <p>© 2026 Ozotec Automobile Private Limited.</p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link href="/privacy" className="transition-colors hover:text-black">
                Privacy notice
              </Link>
              <Link href="/support" className="transition-colors hover:text-black">
                Contact &amp; support
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Centered Book a Test Ride Modal */}
      {isTestRideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-test-ride-title"
          onClick={closeTestRideModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(0,0,0,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={closeTestRideModal}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F3F4F6] text-black transition hover:bg-black hover:text-white"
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
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
                Explore the experience
              </span>
              <h2
                id="footer-test-ride-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-black sm:text-[28px]"
              >
                Book a test ride
              </h2>
              <p className="mb-5 text-[14px] text-neutral-600">
                Tell us a little about your plans. We&apos;ll help you find your fit.
              </p>

              {/* Test Mode Banner */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-black/10 bg-[#F3F4F6] px-4 py-3.5 text-[13.5px] leading-[1.5] text-neutral-700">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-black"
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
                  Test mode. This form won&apos;t send your details or create a real booking.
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
                            ? "bg-black text-white"
                            : "border border-black/15 bg-[#F3F4F6] text-neutral-500"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive ? "text-black" : "text-neutral-500"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Confirmation Screen */}
              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#F3F4F6] text-black">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-[22px] font-semibold text-black">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-neutral-600">
                    No personal details were saved or sent because this form is in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeTestRideModal}
                    className="w-full cursor-pointer rounded-full bg-black px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-neutral-800"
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
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="footer-tr-vehicle"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="footer-tr-vehicle"
                            value={form.vehicle}
                            onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                            className="w-full appearance-none rounded-2xl border border-black/15 bg-white px-4 py-3.5 pr-10 text-[15px] text-black outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                          >
                            <option value="Help me choose">Help me choose</option>
                            {OFFICIAL_MODELS.map((model) => (
                              <option key={model} value={model}>
                                {model}
                              </option>
                            ))}
                          </select>
                          <svg
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-pin"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Your PIN code *
                        </label>
                        <input
                          id="footer-tr-pin"
                          type="text"
                          required
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={form.pinCode}
                          onChange={(e) =>
                            setForm({ ...form, pinCode: e.target.value.replace(/\D/g, "") })
                          }
                          placeholder="e.g. 641659"
                          className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-[15px] text-black placeholder-neutral-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-500">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-date"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Preferred date{" "}
                          <span className="font-normal text-neutral-400">optional</span>
                        </label>
                        <input
                          id="footer-tr-date"
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-[15px] text-black outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-500">
                          Your preferred date is a request, subject to availability.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Your details */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="footer-tr-name"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Full name *
                        </label>
                        <input
                          id="footer-tr-name"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-[15px] text-black placeholder-neutral-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-phone"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Phone number *
                        </label>
                        <input
                          id="footer-tr-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-[15px] text-black placeholder-neutral-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-email"
                          className="mb-2 block text-[14px] font-medium text-black"
                        >
                          Email address{" "}
                          <span className="font-normal text-neutral-400">optional</span>
                        </label>
                        <input
                          id="footer-tr-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-black/15 bg-white px-4 py-3.5 text-[15px] text-black placeholder-neutral-400 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Review */}
                  {step === 3 && (
                    <div className="space-y-4 rounded-2xl border border-black/10 bg-[#F3F4F6] p-5 text-[14px]">
                      <div className="flex justify-between gap-4 border-b border-black/10 pb-3">
                        <span className="text-neutral-500">Vehicle</span>
                        <span className="font-medium text-black">{form.vehicle}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-black/10 pb-3">
                        <span className="text-neutral-500">PIN code</span>
                        <span className="font-medium text-black">{form.pinCode || "—"}</span>
                      </div>
                      {form.preferredDate && (
                        <div className="flex justify-between gap-4 border-b border-black/10 pb-3">
                          <span className="text-neutral-500">Preferred date</span>
                          <span className="font-medium text-black">{form.preferredDate}</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 border-b border-black/10 pb-3">
                        <span className="text-neutral-500">Name</span>
                        <span className="font-medium text-black">{form.fullName || "—"}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-neutral-500">Phone</span>
                        <span className="font-medium text-black">{form.phone || "—"}</span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Actions */}
                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                          className="cursor-pointer rounded-full border border-black/15 bg-white px-6 py-3.5 text-[14px] font-semibold text-black transition hover:border-black hover:bg-[#F3F4F6]"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full cursor-pointer rounded-full bg-black px-6 py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-neutral-800"
                      >
                        {step === 3 ? "Submit preview" : "Continue"}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-[12px] text-neutral-500">
                      Preview only · No personal details are saved
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}