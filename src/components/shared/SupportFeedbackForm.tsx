"use client";

import ConsentCheckboxes from "@/components/shell/ConsentCheckboxes";
import React, { useState } from "react";
import { Check, ChevronDown, Shield } from "lucide-react";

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
      className="w-full scroll-mt-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Intro Column */}
        <div className="lg:col-span-4">
          <span className="mb-3 inline-flex rounded-full bg-[#F3F4F6] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-600">
            {isFeedback ? "Feedback" : "Support request"}
          </span>

          <h2 className="mt-2 text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-black sm:text-[38px]">
            {isFeedback ? "Share your feedback" : "How can we help?"}
          </h2>

          <p className="mt-3 text-[14.5px] leading-relaxed text-neutral-600">
            Share your details, select a category, and describe what happened so
            our team can route your request.
          </p>

          <div className="mt-7 flex items-start gap-3 rounded-2xl bg-[#F3F4F6] p-4 text-[12.5px] leading-relaxed text-neutral-600">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-black" />
            <span>
              <strong className="font-semibold text-black">
                Privacy &amp; safety:
              </strong>{" "}
              Never enter OTPs, passwords, bank, card, UPI, Aadhaar, PAN, or
              identity-document numbers.
            </span>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-[#F3F4F6] px-6 py-14 text-center">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-black text-white">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="text-[24px] font-medium tracking-[-0.02em] text-black">
                Request received
              </h3>
              <p className="mt-2 max-w-[400px] text-sm leading-relaxed text-neutral-600">
                Thank you, {form.fullName || "rider"}. Your {form.category}{" "}
                request is ready for our team to follow up on +91 {form.phone}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setGpsStatus("idle");
                  setSubmitted(false);
                }}
                className="mt-7 cursor-pointer rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 1. Contact Details */}
              <div>
                <h3 className="mb-4 text-[15px] font-semibold text-black">
                  1. Contact details
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="support-full-name"
                      className="mb-1.5 block text-[13px] font-medium text-black"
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
                      className="w-full rounded-xl bg-[#F3F4F6] px-4 py-3 text-sm text-black placeholder:text-neutral-400 outline-none transition focus:bg-neutral-200/80"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="support-phone"
                      className="mb-1.5 block text-[13px] font-medium text-black"
                    >
                      Mobile number *
                    </label>
                    <div className="flex items-center rounded-xl bg-[#F3F4F6] px-3.5 transition focus-within:bg-neutral-200/80">
                      <span className="mr-2.5 shrink-0 whitespace-nowrap text-[13px] font-medium text-neutral-600">
                        +91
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
                        className="w-full bg-transparent py-3 text-sm text-black placeholder:text-neutral-400 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="support-email"
                    className="mb-1.5 block text-[13px] font-medium text-black"
                  >
                    Email{" "}
                    <span className="font-normal text-neutral-400">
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
                    className="w-full rounded-xl bg-[#F3F4F6] px-4 py-3 text-sm text-black placeholder:text-neutral-400 outline-none transition focus:bg-neutral-200/80"
                  />
                </div>
              </div>

              {/* 2. Issue Category */}
              <div className="border-t border-black/10 pt-6">
                <label
                  htmlFor="support-category"
                  className="mb-2 block text-[15px] font-semibold text-black"
                >
                  2. Category *
                </label>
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
                    className="w-full appearance-none rounded-xl bg-[#F3F4F6] px-4 py-3 pr-10 text-sm text-black outline-none transition focus:bg-neutral-200/80"
                  >
                    {ISSUE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>

              {/* 3. Details */}
              <div className="border-t border-black/10 pt-6">
                <label
                  htmlFor="support-details"
                  className="mb-2 block text-[15px] font-semibold text-black"
                >
                  3. Details *
                </label>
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
                  placeholder="Describe the issue, when it happened, and any display messages."
                  className="w-full resize-y rounded-xl bg-[#F3F4F6] px-4 py-3 text-sm text-black placeholder:text-neutral-400 outline-none transition focus:bg-neutral-200/80"
                />
                <div className="mt-1.5 flex justify-end text-xs tabular-nums text-neutral-400">
                  {form.details.length}/8000
                </div>
              </div>

              {/* 4. Location */}
              <div className="border-t border-black/10 pt-6">
                <h3 className="mb-3 text-[15px] font-semibold text-black">
                  4. Location
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        locationMethod: "gps",
                      }))
                    }
                    className={`cursor-pointer rounded-xl p-4 text-left transition ${
                      form.locationMethod === "gps"
                        ? "bg-black text-white"
                        : "bg-[#F3F4F6] text-black hover:bg-neutral-200/80"
                    }`}
                  >
                    <p className="text-[13.5px] font-semibold">
                      Use current location
                    </p>
                    <p
                      className={`mt-0.5 text-xs ${
                        form.locationMethod === "gps"
                          ? "text-white/70"
                          : "text-neutral-500"
                      }`}
                    >
                      Fastest when you are at the service location.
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
                    className={`cursor-pointer rounded-xl p-4 text-left transition ${
                      form.locationMethod === "manual"
                        ? "bg-black text-white"
                        : "bg-[#F3F4F6] text-black hover:bg-neutral-200/80"
                    }`}
                  >
                    <p className="text-[13.5px] font-semibold">Enter address</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        form.locationMethod === "manual"
                          ? "text-white/70"
                          : "text-neutral-500"
                      }`}
                    >
                      Use when location permission is unavailable.
                    </p>
                  </button>
                </div>

                {form.locationMethod === "gps" ? (
                  <div className="mt-4 rounded-xl bg-[#F3F4F6] p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-[13px] text-neutral-600">
                        {gpsStatus === "captured" && form.gpsLocation
                          ? `Captured (${form.gpsLocation.lat}, ${form.gpsLocation.lng})`
                          : gpsStatus === "unavailable"
                            ? "Location blocked. Switch to Enter address."
                            : "Capture your current GPS position."}
                      </p>
                      <button
                        type="button"
                        onClick={requestGpsLocation}
                        className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-semibold text-black shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition hover:bg-neutral-200/70"
                      >
                        {gpsStatus === "loading"
                          ? "Locating..."
                          : gpsStatus === "captured"
                            ? "Recapture GPS"
                            : "Capture location"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 space-y-3 rounded-xl bg-[#F3F4F6] p-4">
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
                      className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none"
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
                        placeholder="PIN code"
                        className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none"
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
                        className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none"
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
                        className="w-full rounded-xl bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 outline-none"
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
                <p className="rounded-xl bg-red-50 px-4 py-2.5 text-[13px] text-red-700">
                  {errorMsg}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60 sm:w-auto sm:min-w-[220px]"
                >
                  {submitting
                    ? "Submitting..."
                    : isFeedback
                      ? "Submit feedback"
                      : "Submit support request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}