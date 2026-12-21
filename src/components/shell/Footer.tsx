"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Separator } from "./ui/separator";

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
      <footer className="bg-[#1F4532] text-white/80">
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-14">
          {/* Main Footer Layout */}
          <div className="flex flex-col lg:flex-row justify-between gap-12">
            {/* Brand Column */}
            <div className="lg:w-5/12 space-y-5 flex flex-col items-center lg:items-start text-center lg:text-left">
              <Link href="/" className="inline-flex items-center">
                <div className="h-9 px-4 border border-dashed border-white/35 bg-white/5 flex items-center justify-center text-xs font-medium tracking-[0.18em] uppercase text-white/80">
                  Ozotec EV Logo
                </div>
              </Link>

              <h2 className="text-2xl sm:text-[28px] font-normal leading-snug text-white">
                Innovation to
                <br />
                Serve Society
              </h2>

              <p className="text-sm text-white/70">
                Electric two-wheelers. Made in India.
              </p>
            </div>

            {/* Link Columns: 2 on top, 3rd centered on 2nd row on mobile */}
            <div className="lg:w-7/12 flex flex-wrap justify-center lg:justify-between gap-x-6 gap-y-10 text-center lg:text-left">
              <div className="w-[45%] lg:w-auto">
                <h3 className="text-sm font-semibold text-white mb-4">Explore</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/vehicles" className="hover:text-white transition-colors">
                      Our vehicles
                    </Link>
                  </li>
                  <li>
                    <Link href="/pricing" className="hover:text-white transition-colors">
                      Pricing & configurations
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="hover:text-white transition-colors">
                      Compare models
                    </Link>
                  </li>
                  <li>
                    <Link href="/savings" className="hover:text-white transition-colors">
                      Savings calculator
                    </Link>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openTestRideModal}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Book a test ride
                    </button>
                  </li>
                </ul>
              </div>

              <div className="w-[45%] lg:w-auto">
                <h3 className="text-sm font-semibold text-white mb-4">Own electric</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/ownership#charging" className="hover:text-white transition-colors">
                      Charging & range
                    </Link>
                  </li>
                  <li>
                    <Link href="/ownership#warranty" className="hover:text-white transition-colors">
                      Battery & warranty
                    </Link>
                  </li>
                  <li>
                    <Link href="/findozo" className="hover:text-white transition-colors">
                      Find Ozotec
                    </Link>
                  </li>
                  <li>
                    <Link href="/support" className="hover:text-white transition-colors">
                      Support centre
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className="hover:text-white transition-colors">
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="/feedback" className="hover:text-white transition-colors">
                      Feedback
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="w-[45%] lg:w-auto">
                <h3 className="text-sm font-semibold text-white mb-4">Grow with us</h3>
                <ul className="space-y-3.5 text-sm">
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About Ozotec
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner#partnerships" className="hover:text-white transition-colors">
                      Dealerships
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner#fleets" className="hover:text-white transition-colors">
                      Fleet solutions
                    </Link>
                  </li>
                  <li>
                    <a href="mailto:support@ozotecev.com" className="hover:text-white transition-colors">
                      support@ozotecev.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919943755556" className="hover:text-white transition-colors">
                      +91 99437 55556
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Divider & Legal Bar */}
          <Separator className="mt-14 mb-8 bg-white/15" />
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-white/70 text-center lg:text-left">
            <p>© 2026 Ozotec Automobile Private Limited.</p>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy notice
              </Link>
              <Link href="/support" className="hover:text-white transition-colors">
                Contact & support
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Centered Book a Test Ride Modal */}
      {isTestRideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D2823]/45 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-test-ride-title"
          onClick={closeTestRideModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={closeTestRideModal}
              aria-label="Close modal"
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
                id="footer-test-ride-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1D2823] sm:text-[28px]"
              >
                Book a test ride
              </h2>
              <p className="mb-5 text-[14px] text-[#5C6955]">
                Tell us a little about your plans. We&apos;ll help you find your fit.
              </p>

              {/* Test Mode Banner */}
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

              {/* Confirmation Screen */}
              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#EDF2EA] text-[#1F3B2B]">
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
                  <h3 className="mb-2 text-[22px] font-semibold text-[#1D2823]">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-[#5C6955]">
                    No personal details were saved or sent because this form is in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeTestRideModal}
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
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="footer-tr-vehicle"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="footer-tr-vehicle"
                            value={form.vehicle}
                            onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                            className="w-full appearance-none rounded-2xl border border-[#4B634E] bg-white px-4 py-3.5 pr-10 text-[15px] text-[#1D2823] outline-none ring-1 ring-[#4B634E]/20 transition focus:border-[#1F3B2B]"
                          >
                            <option value="Help me choose">Help me choose</option>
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
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-pin"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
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
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                        <p className="mt-2 text-[12.5px] text-[#5C6955]">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-date"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Preferred date{" "}
                          <span className="font-normal text-[#6D796B]">optional</span>
                        </label>
                        <input
                          id="footer-tr-date"
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] outline-none transition focus:border-[#1F3B2B]"
                        />
                        <p className="mt-2 text-[12.5px] text-[#5C6955]">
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
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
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
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-phone"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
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
                          className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="footer-tr-email"
                          className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                        >
                          Email address{" "}
                          <span className="font-normal text-[#6D796B]">optional</span>
                        </label>
                        <input
                          id="footer-tr-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                        <span className="font-medium text-[#1D2823]">{form.vehicle}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">PIN code</span>
                        <span className="font-medium text-[#1D2823]">{form.pinCode || "—"}</span>
                      </div>
                      {form.preferredDate && (
                        <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                          <span className="text-[#5C6955]">Preferred date</span>
                          <span className="font-medium text-[#1D2823]">{form.preferredDate}</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] pb-3">
                        <span className="text-[#5C6955]">Name</span>
                        <span className="font-medium text-[#1D2823]">{form.fullName || "—"}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-[#5C6955]">Phone</span>
                        <span className="font-medium text-[#1D2823]">{form.phone || "—"}</span>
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
    </>
  );
}