"use client";

import ConsentCheckboxes from "@/components/shell/ConsentCheckboxes";
import React, { useState } from "react";

const ISSUE_CATEGORIES = [
  "General support",
  "Battery",
  "Motor / controller",
  "Charger",
  "Brake / tyre",
  "Spare parts",
  "Dealer experience",
  "Warranty",
  "Other",
] as const;

interface SupportFormState {
  fullName: string;
  phone: string;
  email: string;
  category: string;
  details: string;
  locationMethod: "gps" | "manual";
  gpsLocation: { lat: number; lng: number } | null;
  manualAddress: string;
  pinCode: string;
  district: string;
  stateName: string;
  agreeContact: boolean;
  agreeOffers: boolean;
}

const INITIAL_FORM: SupportFormState = {
  fullName: "",
  phone: "",
  email: "",
  category: "General support",
  details: "",
  locationMethod: "gps",
  gpsLocation: null,
  manualAddress: "",
  pinCode: "",
  district: "",
  stateName: "",
  agreeContact: false,
  agreeOffers: false,
};

interface SupportFeedbackFormProps {
  /** Use "support" on the Support page and "feedback" on the Feedback page */
  variant?: "support" | "feedback";
}

export default function SupportFeedbackForm({
  variant = "support",
}: SupportFeedbackFormProps) {
  const [form, setForm] = useState<SupportFormState>(INITIAL_FORM);
  const [gpsStatus, setGpsStatus] = useState<
    "idle" | "loading" | "captured" | "unavailable"
  >("idle");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isFeedback = variant === "feedback";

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

    if (!form.details.trim()) {
      setErrorMsg("Please describe your issue or feedback.");
      return;
    }

    if (
      form.locationMethod === "gps" &&
      !form.gpsLocation &&
      !form.pinCode &&
      !form.manualAddress.trim()
    ) {
      setErrorMsg(
        "Please capture your GPS location or switch to manual address entry."
      );
      return;
    }

    if (
      form.locationMethod === "manual" &&
      !form.manualAddress.trim() &&
      !form.pinCode.trim() &&
      !(form.district.trim() && form.stateName.trim())
    ) {
      setErrorMsg("Please enter your address, PIN code, or district & state.");
      return;
    }

    setSubmitting(true);

    const payload = {
      requestType: variant,
      fullName: form.fullName.trim(),
      phone: `+91${form.phone.replace(/\D/g, "").slice(-10)}`,
      email: form.email.trim() || null,
      category: form.category,
      details: form.details.trim(),
      location: {
        method: form.locationMethod,
        gps: form.gpsLocation,
        address: form.manualAddress.trim() || null,
        pinCode: form.pinCode.trim() || null,
        district: form.district.trim() || null,
        state: form.stateName.trim() || null,
      },
      consent: {
        agreeContact: form.agreeContact,
        agreeOffers: form.agreeOffers,
      },
      source: `website-${variant}-page`,
      submittedAt: new Date().toISOString(),
    };

    try {
      // TODO: Connect to Ozotec One ERP inbound API route later
      console.log(`ERP ${variant} payload (ready for API):`, payload);
      setSubmitted(true);
    } catch {
      setErrorMsg("Could not submit your request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={isFeedback ? "feedback-form" : "support-form"}
      className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="overflow-hidden rounded-[24px] border border-neutral-200 bg-white p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase text-[#1F3B2B]">
              Official {isFeedback ? "feedback" : "support"} request
            </span>

            <h2 className="mt-2 text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] text-[#1D2823] sm:text-[36px]">
              {isFeedback ? "Share your feedback" : "How can we help?"}
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.65] text-[#5C6955]">
              Provide your contact details, pick the closest category, and tell
              us what happened so our team can route your request accurately.
            </p>

            {/* Privacy & Safety Notice */}
            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-[12.5px] leading-[1.55] text-[#4B5849]">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1F3B2B]"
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
                <strong className="font-semibold text-[#1D2823]">
                  Privacy and safety:
                </strong>{" "}
                Details are used to review this request and contact you. Never
                enter OTPs, passwords, bank, card, UPI, Aadhaar, PAN, or
                unrelated identity-document information.
              </span>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-8">
            <div className="rounded-[20px] border border-neutral-200 bg-white p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full border border-[#1F3B2B]/20 bg-white text-[#1F3B2B]">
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
                  <h3 className="text-[24px] font-semibold text-[#1D2823]">
                    Request received
                  </h3>
                  <p className="mt-2 max-w-[400px] text-[14px] leading-[1.6] text-[#5C6955]">
                    Thank you, {form.fullName || "rider"}. Your {form.category}{" "}
                    request is ready for our support team to review and follow
                    up on +91 {form.phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setGpsStatus("idle");
                      setSubmitted(false);
                    }}
                    className="mt-7 cursor-pointer rounded-full border border-neutral-300 bg-white px-6 py-2.5 text-[13px] font-semibold text-[#1D2823] transition hover:border-[#1F3B2B]"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* 1. Contact Details */}
                  <div>
                    <h3 className="mb-4 text-[15px] font-semibold text-[#1D2823]">
                      1. How can we contact you?
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="support-full-name"
                          className="mb-1.5 block text-[13px] font-medium text-[#1D2823]"
                        >
                          Name *
                        </label>
                        <input
                          id="support-full-name"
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
                          className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[14px] text-[#1D2823] placeholder-neutral-400 outline-none transition focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="support-phone"
                          className="mb-1.5 block text-[13px] font-medium text-[#1D2823]"
                        >
                          Mobile number *
                        </label>
                        <div className="flex items-center rounded-xl border border-neutral-200 bg-white px-3.5 transition focus-within:border-[#1F3B2B] focus-within:ring-1 focus-within:ring-[#1F3B2B]">
                          <span className="mr-2.5 shrink-0 whitespace-nowrap text-[13px] font-medium text-[#5C6955]">
                            IN +91
                          </span>
                          <input
                            id="support-phone"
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
                            className="w-full bg-transparent py-3 text-[14px] text-[#1D2823] placeholder-neutral-400 outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="support-email"
                        className="mb-1.5 block text-[13px] font-medium text-[#1D2823]"
                      >
                        Email{" "}
                        <span className="font-normal text-neutral-500">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="support-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="name@example.com"
                        className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[14px] text-[#1D2823] placeholder-neutral-400 outline-none transition focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                      />
                    </div>
                  </div>

                  {/* 2. Issue Category */}
                  <div className="border-t border-neutral-200 pt-6">
                    <label
                      htmlFor="support-category"
                      className="mb-2 block text-[15px] font-semibold text-[#1D2823]"
                    >
                      2. What needs attention? *
                    </label>
                    <p className="mb-3 text-[13px] text-[#5C6955]">
                      Choose the category that most closely matches the concern.
                    </p>
                    <div className="relative">
                      <select
                        id="support-category"
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full appearance-none rounded-xl border border-neutral-200 bg-white px-4 py-3 pr-10 text-[14px] text-[#1D2823] outline-none transition focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                      >
                        {ISSUE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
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

                  {/* 3. Feedback or Complaint */}
                  <div className="border-t border-neutral-200 pt-6">
                    <label
                      htmlFor="support-details"
                      className="mb-2 block text-[15px] font-semibold text-[#1D2823]"
                    >
                      3. Tell us what happened *
                    </label>
                    <p className="mb-3 text-[13px] text-[#5C6955]">
                      Share the important facts so the support team can route
                      the request correctly.
                    </p>
                    <textarea
                      id="support-details"
                      required
                      rows={5}
                      maxLength={8000}
                      value={form.details}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          details: e.target.value,
                        }))
                      }
                      placeholder="Describe the issue, when it happened, vehicle symptoms, previous service visits, and the support you need."
                      className="w-full resize-y rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[14px] text-[#1D2823] placeholder-neutral-400 outline-none transition focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-[12px] text-neutral-500">
                      <span>
                        Clear details help us resolve your request faster.
                      </span>
                      <span>{form.details.length}/8000</span>
                    </div>
                  </div>

                  {/* 4. Location */}
                  <div className="border-t border-neutral-200 pt-6">
                    <h3 className="mb-2 text-[15px] font-semibold text-[#1D2823]">
                      4. Where should we follow up?
                    </h3>
                    <p className="mb-4 text-[13px] text-[#5C6955]">
                      Choose a current GPS position or enter the relevant
                      address manually.
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            locationMethod: "gps",
                          }))
                        }
                        className={`cursor-pointer rounded-xl border bg-white p-4 text-left transition ${
                          form.locationMethod === "gps"
                            ? "border-[#1F3B2B] ring-1 ring-[#1F3B2B]"
                            : "border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <p className="text-[13.5px] font-semibold text-[#1D2823]">
                          Use current location
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#5C6955]">
                          Fastest when you are at the relevant service location.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            locationMethod: "manual",
                          }))
                        }
                        className={`cursor-pointer rounded-xl border bg-white p-4 text-left transition ${
                          form.locationMethod === "manual"
                            ? "border-[#1F3B2B] ring-1 ring-[#1F3B2B]"
                            : "border-neutral-200 hover:border-neutral-400"
                        }`}
                      >
                        <p className="text-[13.5px] font-semibold text-[#1D2823]">
                          Enter address
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#5C6955]">
                          Use this when location permission is unavailable.
                        </p>
                      </button>
                    </div>

                    {form.locationMethod === "gps" ? (
                      <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <p className="text-[12.5px] text-[#4B5849]">
                            {gpsStatus === "captured" && form.gpsLocation
                              ? `Location captured (${form.gpsLocation.lat}, ${form.gpsLocation.lng})`
                              : gpsStatus === "unavailable"
                                ? "Location permission is blocked. Switch to Enter address or allow access."
                                : "Capture your current GPS position for follow-up."}
                          </p>
                          <button
                            type="button"
                            onClick={requestGpsLocation}
                            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-neutral-300 bg-white px-4 py-2 text-[12.5px] font-semibold text-[#1F3B2B] transition hover:border-[#1F3B2B]"
                          >
                            {gpsStatus === "loading"
                              ? "Locating..."
                              : gpsStatus === "captured"
                                ? "Recapture GPS"
                                : "Capture current location"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-4 space-y-3 rounded-xl border border-neutral-200 bg-white p-4">
                        <input
                          type="text"
                          value={form.manualAddress}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              manualAddress: e.target.value,
                            }))
                          }
                          placeholder="Street / area / landmark"
                          className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-[13.5px] text-[#1D2823] placeholder-neutral-400 outline-none focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                        />
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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
                            className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-[13.5px] text-[#1D2823] placeholder-neutral-400 outline-none focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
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
                            className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-[13.5px] text-[#1D2823] placeholder-neutral-400 outline-none focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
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
                            className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-[13.5px] text-[#1D2823] placeholder-neutral-400 outline-none focus:border-[#1F3B2B] focus:ring-1 focus:ring-[#1F3B2B]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <ConsentCheckboxes
                    agreeContact={form.agreeContact}
                    agreeOffers={form.agreeOffers}
                    onChange={(field, value) =>
                      setForm((prev) => ({ ...prev, [field]: value }))
                    }
                  />

                  {errorMsg && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] text-red-700">
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full cursor-pointer rounded-full bg-[#1F3B2B] px-7 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#162C20] disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
                    >
                      {submitting
                        ? "Submitting..."
                        : isFeedback
                          ? "Submit feedback"
                          : "Submit support request"}
                    </button>
                    <p className="mt-3 text-[12px] text-neutral-500">
                      By submitting, you confirm that the information is
                      accurate and authorize Ozotec EV to contact you about this
                      request.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}