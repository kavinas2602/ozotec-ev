"use client";

import ConsentCheckboxes from "@/components/shell/ConsentCheckboxes";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type EnquiryType = "dealership" | "service";

const START_TIMELINES = [
  "Immediately",
  "Within 1 month",
  "Within 2 months",
] as const;

const INVESTMENT_RANGES = [
  "Below ₹10 lakh",
  "₹10–20 lakh",
  "Above ₹20 lakh",
] as const;

interface PartnerFormState {
  enquiryType: EnquiryType;
  startTimeline: string;
  investmentBudget: string;
  runsAutoOrEvBusiness: "Yes" | "No" | "";
  fullName: string;
  phone: string;
  email: string;
  pinCode: string;
  district: string;
  stateName: string;
  gpsLocation: { lat: number; lng: number } | null;
  agreeContact: boolean;
  agreeOffers: boolean;
}

const INITIAL_FORM: PartnerFormState = {
  enquiryType: "dealership",
  startTimeline: "",
  investmentBudget: "",
  runsAutoOrEvBusiness: "",
  fullName: "",
  phone: "",
  email: "",
  pinCode: "",
  district: "",
  stateName: "",
  gpsLocation: null,
  agreeContact: false,
  agreeOffers: false,
};

export default function PartnerPage() {
  const [form, setForm] = useState<PartnerFormState>(INITIAL_FORM);
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "loading" | "captured" | "unavailable"
  >("idle");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFormWithType = (type: EnquiryType) => {
    setForm((prev) => ({ ...prev, enquiryType: type }));
    setSubmitted(false);
    setErrorMsg(null);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };

  const requestGpsLocation = () => {
    if (!navigator.geolocation) {
      setGpsStatus("unavailable");
      return;
    }

    setGpsStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          gpsLocation: {
            lat: Number(position.coords.latitude.toFixed(6)),
            lng: Number(position.coords.longitude.toFixed(6)),
          },
        }));
        setGpsStatus("captured");
      },
      () => {
        setGpsStatus("unavailable");
      },
      { timeout: 8000 }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !form.startTimeline ||
      !form.investmentBudget ||
      !form.runsAutoOrEvBusiness
    ) {
      setErrorMsg("Please answer all three planning questions above.");
      return;
    }

    if (
      !form.gpsLocation &&
      !form.pinCode &&
      !(form.district && form.stateName)
    ) {
      setErrorMsg(
        "Please share your GPS location or enter your PIN code / District & State."
      );
      return;
    }

    setSubmitting(true);

    const payload = {
      enquiryType: form.enquiryType,
      startTimeline: form.startTimeline,
      investmentBudget: form.investmentBudget,
      runsAutoOrEvBusiness: form.runsAutoOrEvBusiness === "Yes",
      fullName: form.fullName.trim(),
      phone: `+91${form.phone.replace(/\D/g, "").slice(-10)}`,
      email: form.email.trim() || null,
      location: {
        pinCode: form.pinCode.trim() || null,
        district: form.district.trim() || null,
        state: form.stateName.trim() || null,
        gps: form.gpsLocation,
      },
      consent: {
        agreeContact: form.agreeContact,
        agreeOffers: form.agreeOffers,
      },
      source: "website-partner-page",
      submittedAt: new Date().toISOString(),
    };

    try {
      // TODO: Connect this endpoint to your Ozotec One ERP inbound API route
      // const res = await fetch("/api/erp/dealership-enquiry", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(payload),
      // });
      // if (!res.ok) throw new Error("Failed to submit application");

      console.log("ERP Dealership Payload (ready for API):", payload);
      setSubmitted(true);
    } catch {
      setErrorMsg(
        "We could not submit your application right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200`}
    >
      {/* 1. Hero Section */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-12 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="mb-4 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              THE NEXT OPPORTUNITY IS ELECTRIC
            </span>

            <h1 className="mb-6 text-[46px] leading-[1.06] tracking-[-0.03em] sm:text-[58px] lg:text-[64px]">
              <span className="block font-medium text-neutral-950 dark:text-white">
                Let&apos;s move
              </span>
              <span className="block font-medium tracking-[-0.025em] text-[#1F4532] dark:text-[#52B788]">
                business forward.
              </span>
            </h1>

            <p className="mb-8 max-w-[490px] text-[15px] leading-[1.68] text-neutral-600 dark:text-white sm:text-[15.5px]">
              Bring electric mobility to your community. Build a fleet around
              your everyday operations. Find your next chapter with Ozotec.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToFormWithType("dealership")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1F4532] px-7 py-3.5 text-[13px] font-semibold text-white shadow-[0_6px_16px_rgba(31,69,50,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173627] dark:hover:bg-[#52B788] dark:hover:text-black"
              >
                Become a partner
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("fleets")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#DCE2D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black px-6 py-3.5 text-[13px] font-semibold text-neutral-950 dark:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532] hover:text-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
              >
                Explore fleet solutions
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#E1E8DC] dark:border-2 dark:border-white/30 bg-[#EBF1E5] dark:bg-black p-7 sm:min-h-[430px] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none relative z-0 select-none text-[44px] font-semibold leading-[0.94] tracking-[-0.03em] text-[#1F4532]/15 dark:text-[#52B788]/25 sm:text-[56px]"
              >
                MORE
                <br />
                POSSIBLE.
              </div>

              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center pt-10 pl-4 sm:pt-12 sm:pl-6">
                <img
                  src="/images/ozotec-bheem.png"
                  alt="Ozotec Bheem electric utility vehicle"
                  className="h-auto max-h-[290px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(29,40,35,0.14)] sm:max-h-[330px]"
                />
              </div>

              <p className="relative z-20 text-[12.5px] font-medium text-neutral-600 dark:text-white">
                Built for your next move.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dealership & Service Partnerships */}
      <section
        id="partnerships"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="mb-10 max-w-[780px]">
          <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
            GROW SOMETHING THAT MOVES PEOPLE
          </span>

          <h2 className="mb-2.5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[42px]">
            Your local knowledge. Our electric ambition.
          </h2>

          <p className="text-[14.5px] leading-[1.6] text-neutral-600 dark:text-white">
            Start a conversation about bringing Ozotec closer to the riders in
            your community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {/* Card 1: Dealership Partners */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#E1E8DC] dark:border-2 dark:border-white/30 bg-[#F1F5EC] dark:bg-black p-8 sm:p-11 transition-all duration-300 hover:shadow-lg hover:border-[#1F4532]/40 dark:hover:border-[#52B788]/60">
            <div>
              <div className="mb-6 text-[#1F4532] dark:text-[#52B788]">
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

              <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                DEALERSHIP PARTNERS
              </span>

              <h3 className="mb-4 text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[32px]">
                Bring a new choice
                <br />
                to your community.
              </h3>

              <p className="mb-6 max-w-[440px] text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Tell us about your city, business experience, location and
                plans. We&apos;ll help you explore the fit and discuss the
                requirements.
              </p>

              <ul className="mb-9 space-y-2.5 text-[13px] font-medium text-[#1F4532] dark:text-white">
                {[
                  "Retail and customer experience",
                  "Vehicle enquiries and test rides",
                  "Local market opportunities",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F4532] dark:bg-[#52B788]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => scrollToFormWithType("dealership")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1F4532] px-7 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173627] dark:hover:bg-[#52B788] dark:hover:text-black"
              >
                Explore a dealership
              </button>
            </div>
          </div>

          {/* Card 2: Service Partners */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-white dark:bg-black p-8 sm:p-11 transition-all duration-300 hover:shadow-lg hover:border-[#1F4532]/40 dark:hover:border-[#52B788]/60">
            <div>
              <div className="mb-6 text-[#1F4532] dark:text-[#52B788]">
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

              <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                SERVICE PARTNERS
              </span>

              <h3 className="mb-4 text-[28px] font-medium leading-[1.16] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[32px]">
                Keep the everyday
                <br />
                moving forward.
              </h3>

              <p className="mb-6 max-w-[440px] text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Have workshop expertise and a customer-first approach? Share
                your capabilities and talk about service partnership
                opportunities.
              </p>

              <ul className="mb-9 space-y-2.5 text-[13px] font-medium text-[#1F4532] dark:text-white">
                {[
                  "Technical capability and facilities",
                  "Local rider support",
                  "Service readiness and training needs",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F4532] dark:bg-[#52B788]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => scrollToFormWithType("service")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#DCE2D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black px-7 py-3.5 text-[13px] font-semibold text-neutral-950 dark:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532] hover:text-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
              >
                Enquire about service partnership
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Fleets That Fit Your Operation */}
      <section
        id="fleets"
        className="w-full scroll-mt-24 bg-[#F3F6EF] dark:bg-neutral-950 border-y border-neutral-200/80 dark:border-y dark:border-white/20 py-16 sm:py-22 transition-colors duration-200"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="relative flex min-h-[340px] items-center justify-center lg:col-span-6 sm:min-h-[400px]">
              <div
                aria-hidden="true"
                className="absolute h-[300px] w-[360px] rounded-[54%_46%_48%_52%/52%_48%_52%_48%] bg-[#E2EBDA] dark:bg-black dark:border-2 dark:border-white/30 sm:h-[360px] sm:w-[460px]"
              />
              <img
                src="/images/ozotec-bheem-lite.png"
                alt="Ozotec Bheem Lite utility vehicle"
                className="relative z-10 h-auto max-h-[280px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(29,40,35,0.14)] sm:max-h-[330px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-0 z-20 select-none text-[32px] font-semibold leading-[0.98] tracking-[-0.025em] text-[#1F4532]/25 dark:text-[#52B788]/40 sm:bottom-4 sm:text-[42px]"
              >
                WORK DAYS.
                <br />
                ELECTRIC WAYS.
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                FLEETS THAT FIT YOUR OPERATION
              </span>

              <h2 className="mb-5 text-[34px] font-medium leading-[1.1] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[44px]">
                Your routes.
                <br />
                Your workload.
                <br />
                Your electric plan.
              </h2>

              <p className="mb-7 max-w-[500px] text-[14.5px] leading-[1.68] text-neutral-600 dark:text-white">
                From daily deliveries to business travel, the right setup starts
                with your actual operation. Let&apos;s look at routes, load,
                charging access and support together.
              </p>

              <div className="mb-9 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 text-[13.5px] font-medium text-neutral-700 dark:text-white">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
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
                  <span>Daily distance &amp; payload</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-neutral-700 dark:text-white">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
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
                  <span>Charging &amp; shift planning</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-neutral-700 dark:text-white">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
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
                  <span>Service &amp; operating needs</span>
                </div>

                <div className="flex items-center gap-3 text-[13.5px] font-medium text-neutral-700 dark:text-white">
                  <svg
                    className="h-5.5 w-5.5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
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

              <button
                type="button"
                onClick={() => scrollToFormWithType("dealership")}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1F4532] px-7 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173627] dark:hover:bg-[#52B788] dark:hover:text-black"
              >
                Discuss your fleet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. From an Idea to the Next Step */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-16 pb-14 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mb-10">
          <span className="mb-2.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
            A CONVERSATION, THEN A CLEAR PLAN
          </span>

          <h2 className="text-[34px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[42px]">
            From an idea to the next step.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-neutral-200 dark:border-white/25 pt-9 md:grid-cols-3">
          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] dark:bg-black dark:border-2 dark:border-white/30 text-[#1F4532] dark:text-[#52B788]">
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
            <h3 className="mb-2 text-[17px] font-semibold text-neutral-950 dark:text-white">
              Tell us your plans
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-neutral-600 dark:text-white">
              Share your city, business profile and the opportunity you see.
            </p>
          </div>

          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] dark:bg-black dark:border-2 dark:border-white/30 text-[#1F4532] dark:text-[#52B788]">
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
            <h3 className="mb-2 text-[17px] font-semibold text-neutral-950 dark:text-white">
              Find the right fit
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-neutral-600 dark:text-white">
              Discuss the requirements, local needs and practical questions.
            </p>
          </div>

          <div>
            <div className="mb-5 grid h-13 w-13 place-items-center rounded-full bg-[#EFF4EA] dark:bg-black dark:border-2 dark:border-white/30 text-[#1F4532] dark:text-[#52B788]">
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
            <h3 className="mb-2 text-[17px] font-semibold text-neutral-950 dark:text-white">
              Work through the details
            </h3>
            <p className="max-w-[340px] text-[13.5px] leading-[1.65] text-neutral-600 dark:text-white">
              Review the proposed terms and next steps with the Ozotec team.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Inline Dealership & Partnership Application Form (#apply) */}
      <section
        id="apply"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="overflow-hidden rounded-[24px] border border-neutral-200 dark:border-2 dark:border-white/30 bg-white dark:bg-black p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Intro Column */}
            <div className="lg:col-span-4">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1F4532] dark:text-[#52B788]">
                Official Form
              </span>
              <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[36px]">
                Apply for an Ozotec EV dealership
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-neutral-600 dark:text-white">
                Three quick questions, then your contact details. Your enquiry
                will go directly to the Ozotec dealership team.
              </p>

              {/* Safety Notice */}
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 p-4 text-[12.5px] leading-[1.55] text-neutral-600 dark:text-white">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                  />
                </svg>
                <span>
                  <strong className="font-semibold text-neutral-950 dark:text-white">
                    Application safety:
                  </strong>{" "}
                  Ozotec does not request payments, OTPs, bank details, or
                  identity documents through this form.
                </span>
              </div>
            </div>

            {/* Right Clean Form Column */}
            <div className="lg:col-span-8">
              <div className="rounded-[20px] border border-neutral-200 dark:border-2 dark:border-white/30 bg-white dark:bg-black p-6 sm:p-8">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-[#1F4532]/20 dark:border-[#52B788]/50 bg-white dark:bg-neutral-950 text-[#1F4532] dark:text-[#52B788]">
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
                    <h3 className="text-[24px] font-semibold text-neutral-950 dark:text-white">
                      Application received
                    </h3>
                    <p className="mt-2 max-w-[400px] text-[14px] leading-[1.6] text-neutral-600 dark:text-white">
                      Thank you, {form.fullName || "partner"}. Our dealership
                      team will reach out to you on +91 {form.phone} shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setGpsStatus("idle");
                        setSubmitted(false);
                      }}
                      className="mt-7 cursor-pointer rounded-full border border-neutral-300 dark:border-white/30 bg-white dark:bg-neutral-950 px-6 py-2.5 text-[13px] font-semibold text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Enquiry Type Selector (Dealership & Service only) */}
                    <div>
                      <span className="mb-2.5 block text-[13px] font-semibold text-neutral-950 dark:text-white">
                        Partnership type
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {(
                          [
                            { id: "dealership", label: "Dealership" },
                            { id: "service", label: "Service partner" },
                          ] as const
                        ).map((opt) => {
                          const active = form.enquiryType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({
                                  ...prev,
                                  enquiryType: opt.id,
                                }))
                              }
                              className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition ${
                                active
                                  ? "bg-[#1F4532] text-white"
                                  : "border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white hover:border-[#1F4532] dark:hover:border-[#52B788]"
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Q1: When would you like to start? */}
                    <div>
                      <span className="mb-2.5 block text-[14px] font-semibold text-neutral-950 dark:text-white">
                        When would you like to start? *
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {START_TIMELINES.map((option) => {
                          const checked = form.startTimeline === option;
                          return (
                            <label
                              key={option}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13.5px] font-medium transition ${
                                checked
                                  ? "border-[#1F4532] dark:border-[#52B788] bg-[#F3F6F1] dark:bg-[#131C17] text-neutral-950 dark:text-white ring-1 ring-[#1F4532] dark:ring-[#52B788]"
                                  : "border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white hover:border-neutral-400 dark:hover:border-white/60"
                              }`}
                            >
                              <input
                                type="radio"
                                name="startTimeline"
                                value={option}
                                checked={checked}
                                onChange={(e) =>
                                  setForm((prev) => ({
                                    ...prev,
                                    startTimeline: e.target.value,
                                  }))
                                }
                                className="h-4 w-4 accent-[#1F4532] dark:accent-[#52B788]"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Q2: How much are you planning to invest? */}
                    <div>
                      <span className="mb-2.5 block text-[14px] font-semibold text-neutral-950 dark:text-white">
                        How much are you planning to invest? *
                      </span>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                        {INVESTMENT_RANGES.map((option) => {
                          const checked = form.investmentBudget === option;
                          return (
                            <label
                              key={option}
                              className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[13.5px] font-medium transition ${
                                checked
                                  ? "border-[#1F4532] dark:border-[#52B788] bg-[#F3F6F1] dark:bg-[#131C17] text-neutral-950 dark:text-white ring-1 ring-[#1F4532] dark:ring-[#52B788]"
                                  : "border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white hover:border-neutral-400 dark:hover:border-white/60"
                              }`}
                            >
                              <input
                                type="radio"
                                name="investmentBudget"
                                value={option}
                                checked={checked}
                                onChange={(e) =>
                                  setForm((prev) => ({
                                    ...prev,
                                    investmentBudget: e.target.value,
                                  }))
                                }
                                className="h-4 w-4 accent-[#1F4532] dark:accent-[#52B788]"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Q3: Do you currently run an automobile or EV business? */}
                    <div>
                      <span className="mb-2.5 block text-[14px] font-semibold text-neutral-950 dark:text-white">
                        Do you currently run an automobile or EV business? *
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {(["Yes", "No"] as const).map((option) => {
                          const checked = form.runsAutoOrEvBusiness === option;
                          return (
                            <label
                              key={option}
                              className={`flex min-w-[120px] cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-[13.5px] font-medium transition ${
                                checked
                                  ? "border-[#1F4532] dark:border-[#52B788] bg-[#F3F6F1] dark:bg-[#131C17] text-neutral-950 dark:text-white ring-1 ring-[#1F4532] dark:ring-[#52B788]"
                                  : "border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white hover:border-neutral-400 dark:hover:border-white/60"
                              }`}
                            >
                              <input
                                type="radio"
                                name="runsAutoOrEvBusiness"
                                value={option}
                                checked={checked}
                                onChange={() =>
                                  setForm((prev) => ({
                                    ...prev,
                                    runsAutoOrEvBusiness: option,
                                  }))
                                }
                                className="h-4 w-4 accent-[#1F4532] dark:accent-[#52B788]"
                              />
                              <span>{option}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-neutral-200 dark:border-white/25 pt-6">
                      <h3 className="mb-4 text-[15px] font-semibold text-neutral-950 dark:text-white">
                        How can our dealership team contact you?
                      </h3>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="apply-full-name"
                            className="mb-1.5 block text-[13px] font-medium text-neutral-950 dark:text-white"
                          >
                            Full name *
                          </label>
                          <input
                            id="apply-full-name"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                fullName: e.target.value,
                              }))
                            }
                            placeholder="Your full name"
                            className="w-full rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3 text-[14px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788] focus:ring-1 focus:ring-[#1F4532] dark:focus:ring-[#52B788]"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="apply-phone"
                            className="mb-1.5 block text-[13px] font-medium text-neutral-950 dark:text-white"
                          >
                            Mobile number *
                          </label>
                          <div className="flex items-center rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 px-3.5 transition focus-within:border-[#1F4532] dark:focus-within:border-[#52B788] focus-within:ring-1 focus-within:ring-[#1F4532] dark:focus-within:ring-[#52B788]">
                            <span className="mr-2.5 shrink-0 whitespace-nowrap text-[13px] font-medium text-neutral-600 dark:text-white">
                              IN +91
                            </span>
                            <input
                              id="apply-phone"
                              type="tel"
                              required
                              inputMode="numeric"
                              maxLength={10}
                              pattern="[0-9]{10}"
                              value={form.phone}
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  phone: e.target.value.replace(/\D/g, ""),
                                }))
                              }
                              placeholder="98765 43210"
                              className="w-full bg-transparent py-3 text-[14px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <label
                          htmlFor="apply-email"
                          className="mb-1.5 block text-[13px] font-medium text-neutral-950 dark:text-white"
                        >
                          Email address{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="apply-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              email: e.target.value,
                            }))
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3 text-[14px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788] focus:ring-1 focus:ring-[#1F4532] dark:focus:ring-[#52B788]"
                        />
                      </div>

                      {/* Location (GPS or PIN code / District & State fallback) */}
                      <div className="mt-5 rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-neutral-950 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-[12.5px] leading-[1.5] text-neutral-600 dark:text-white">
                            Share your current GPS location, or enter your PIN
                            code / district and state below.
                          </p>
                          <button
                            type="button"
                            onClick={requestGpsLocation}
                            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-neutral-300 dark:border-white/30 bg-white dark:bg-black px-4 py-2 text-[12px] font-semibold text-[#1F4532] dark:text-[#52B788] transition hover:border-[#1F4532] dark:hover:border-[#52B788]"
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
                                d="M12 2v2m0 16v2m10-10h-2M4 12H2m15 0a5 5 0 11-10 0 5 5 0 0110 0z"
                              />
                            </svg>
                            {gpsStatus === "loading"
                              ? "Locating..."
                              : gpsStatus === "captured"
                                ? "GPS captured"
                                : "Use GPS location"}
                          </button>
                        </div>

                        {gpsStatus === "unavailable" && (
                          <p className="mt-2 text-[12px] text-neutral-500 dark:text-white/80">
                            GPS unavailable — please fill in your PIN code or
                            district and state below.
                          </p>
                        )}

                        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={form.pinCode}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                pinCode: e.target.value.replace(/\D/g, ""),
                              }))
                            }
                            placeholder="PIN code (e.g. 641659)"
                            className="w-full rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-black px-3.5 py-2.5 text-[13.5px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788] focus:ring-1 focus:ring-[#1F4532] dark:focus:ring-[#52B788]"
                          />
                          <input
                            type="text"
                            value={form.district}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                district: e.target.value,
                              }))
                            }
                            placeholder="District"
                            className="w-full rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-black px-3.5 py-2.5 text-[13.5px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788] focus:ring-1 focus:ring-[#1F4532] dark:focus:ring-[#52B788]"
                          />
                          <input
                            type="text"
                            value={form.stateName}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                stateName: e.target.value,
                              }))
                            }
                            placeholder="State"
                            className="w-full rounded-xl border border-neutral-200 dark:border-white/30 bg-white dark:bg-black px-3.5 py-2.5 text-[13.5px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none focus:border-[#1F4532] dark:focus:border-[#52B788] focus:ring-1 focus:ring-[#1F4532] dark:focus:ring-[#52B788]"
                          />
                        </div>
                      </div>
                    </div>

                    <ConsentCheckboxes
                      agreeContact={form.agreeContact}
                      agreeOffers={form.agreeOffers}
                      onChange={(field, value) =>
                        setForm((prev) => ({ ...prev, [field]: value }))
                      }
                    />

                    {errorMsg && (
                      <p className="rounded-xl border border-red-200 dark:border-red-500/40 bg-red-50 dark:bg-red-950/40 px-4 py-2.5 text-[13px] text-red-700 dark:text-red-300">
                        {errorMsg}
                      </p>
                    )}

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full cursor-pointer rounded-full bg-[#1F4532] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#173627] dark:hover:bg-[#52B788] dark:hover:text-black disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
                      >
                        {submitting ? "Submitting..." : "Submit application"}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Forest Green Test Ride CTA Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[24px] bg-[#173628] dark:bg-black dark:border-2 dark:border-white/30 px-8 py-12 sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-12 h-[440px] w-[440px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-28 h-[310px] w-[310px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-14 h-56 w-56 -translate-y-1/2 text-white/[0.06]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#52B788]">
                LESS WONDERING. MORE WANDERING.
              </span>

              <h2 className="mb-4 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>

              <p className="mb-8 text-[14.5px] text-white/85 dark:text-white">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/findozo"
                  className="inline-flex items-center justify-center rounded-full bg-[#F5F7F2] px-7 py-3.5 text-[13px] font-semibold text-[#173628] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white dark:hover:bg-[#52B788] dark:hover:text-black"
                >
                  Book a test ride
                </Link>

                <Link
                  href="/findozo"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-transparent px-6 py-3.5 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#52B788] hover:text-[#52B788]"
                >
                  <svg
                    className="h-5 w-5 text-[#52B788]"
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