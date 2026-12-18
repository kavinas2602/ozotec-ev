'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, X } from 'lucide-react';
import ConsentCheckboxes from '@/components/shell/ConsentCheckboxes';

export default function TestRideBanner() {
  const [testRideOpen, setTestRideOpen] = useState(false);
  const [testRideStep, setTestRideStep] = useState(1);
  const [testRideForm, setTestRideForm] = useState({
    model: 'Help me choose',
    pinCode: '',
    preferredDate: '',
    name: '',
    phone: '',
    email: '',
    agreeContact: false,
    agreeOffers: false,
  });

  const handleClose = () => {
    setTestRideOpen(false);
    setTestRideStep(1);
  };

  return (
    <>
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-4">
        <div className="relative rounded-2xl bg-[#1F4532] text-white overflow-hidden">
          {/* Decorative Rings & Lightning Watermark */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            fill="none"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[65%] opacity-20"
          >
            <circle cx="380" cy="200" r="180" stroke="white" strokeWidth="1" />
            <circle cx="380" cy="200" r="260" stroke="white" strokeWidth="1" />
            <path
              d="M475 55L405 180H460L420 315L520 155H460L475 55Z"
              fill="white"
              fillOpacity="0.18"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 px-8 sm:px-12 lg:px-16 pt-12 lg:py-0">
            {/* Left Copy & Buttons */}
            <div className="lg:col-span-7 lg:py-16 space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
                Less wondering. More wandering.
              </p>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>
              <p className="text-sm sm:text-base text-white/80 max-w-md">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setTestRideStep(1);
                    setTestRideOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F3F6F1] px-7 py-3 text-sm font-medium text-[#1F4532] hover:bg-white transition-colors"
                >
                  Book a test ride
                </button>
                <Link
                  href="/findozo"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <MapPin className="w-4 h-4 stroke-[1.9]" />
                  <span>Find Ozotec</span>
                </Link>
              </div>
            </div>

            {/* Right Scooter Image (replace path with your actual PNG in public/images/) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end self-end">
              <Image
                src="/images/vehicles/flio-white.png"
                alt="Ozotec Electric Scooter"
                width={460}
                height={420}
                className="w-64 sm:w-80 lg:w-[340px] h-auto object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Book a Test Ride Modal */}
      {testRideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="test-ride-modal-title"
        >
          <div className="relative flex w-full max-w-[460px] max-h-[92dvh] flex-col overflow-y-auto rounded-[28px] bg-white px-7 pt-8 pb-8 shadow-2xl sm:px-9">
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F3F5F2] text-[#1D2823] transition hover:bg-[#E4EADF]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
              EXPLORE THE EXPERIENCE
            </span>
            <h2
              id="test-ride-modal-title"
              className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1D2823]"
            >
              Book a test ride
            </h2>
            <p className="mb-5 text-[14px] text-[#5C6955]">
              Tell us a little about your plans. We&apos;ll help you find your fit.
            </p>

            {/* Test Mode Banner */}
            <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#E4EADF] bg-[#F3F7EC] px-4 py-3 text-[13px] leading-[1.45] text-[#4B5849]">
              <span>
                Test mode. This form won&apos;t send your details or create a real booking.
              </span>
            </div>

            {/* Step Indicator */}
            <div className="mb-6 flex items-center justify-between text-[13px] font-medium">
              {[
                { num: 1, label: 'Your plans' },
                { num: 2, label: 'Your details' },
                { num: 3, label: 'Review' },
              ].map((s) => (
                <div key={s.num} className="flex items-center gap-2">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-semibold ${
                      testRideStep === s.num
                        ? 'bg-[#1F3B2B] text-white'
                        : 'border border-[#D1D8CE] text-[#5C6955]'
                    }`}
                  >
                    {s.num}
                  </span>
                  <span
                    className={
                      testRideStep === s.num ? 'text-[#1D2823]' : 'text-[#7A8678]'
                    }
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Step 1: Your plans */}
            {testRideStep === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                    Which Ozotec feels like you?
                  </label>
                  <select
                    value={testRideForm.model}
                    onChange={(e) =>
                      setTestRideForm((prev) => ({ ...prev, model: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#1F3B2B] bg-white px-4 py-3 text-[14px] text-[#1D2823] outline-none"
                  >
                    <option value="Help me choose">Help me choose</option>
                    <option value="Flio">Flio</option>
                    <option value="Bheem">Bheem</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                    Your PIN code *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 641659"
                    value={testRideForm.pinCode}
                    onChange={(e) =>
                      setTestRideForm((prev) => ({ ...prev, pinCode: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                  />
                  <p className="mt-1 text-[12px] text-[#5C6955]">
                    Helps us connect you with the right team.
                  </p>
                </div>

                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                    Preferred date{' '}
                    <span className="font-normal text-[#7A8678]">optional</span>
                  </label>
                  <input
                    type="date"
                    value={testRideForm.preferredDate}
                    onChange={(e) =>
                      setTestRideForm((prev) => ({
                        ...prev,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                  />
                  <p className="mt-1 text-[12px] text-[#5C6955]">
                    Your preferred date is a request, subject to availability.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTestRideStep(2)}
                  className="mt-2 w-full cursor-pointer rounded-full bg-[#1F3B2B] py-3.5 text-[14.5px] font-medium text-white transition hover:opacity-95"
                >
                  Continue
                </button>
              </div>
            )}

            {/* Step 2: Your details + Terms & Consent Checkboxes */}
            {testRideStep === 2 && (
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Full name *"
                  value={testRideForm.name}
                  onChange={(e) =>
                    setTestRideForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                />
                <input
                  type="tel"
                  placeholder="Phone number *"
                  value={testRideForm.phone}
                  onChange={(e) =>
                    setTestRideForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                />
                <input
                  type="email"
                  placeholder="Email address *"
                  value={testRideForm.email}
                  onChange={(e) =>
                    setTestRideForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                />

                <ConsentCheckboxes
                  agreeContact={testRideForm.agreeContact}
                  agreeOffers={testRideForm.agreeOffers}
                  onChange={(field, value) =>
                    setTestRideForm((prev) => ({ ...prev, [field]: value }))
                  }
                />

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setTestRideStep(1)}
                    className="w-1/3 cursor-pointer rounded-full border border-[#D1D8CE] py-3 text-[14px] font-medium text-[#1D2823]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    disabled={!testRideForm.agreeContact}
                    onClick={() => setTestRideStep(3)}
                    className="w-2/3 cursor-pointer rounded-full bg-[#1F3B2B] py-3 text-[14px] font-medium text-white disabled:opacity-50"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Review */}
            {testRideStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2 rounded-2xl border border-[#E4EADF] bg-[#F8FAF7] p-4 text-[13.5px] text-[#1D2823]">
                  <p>
                    <strong>Model:</strong> {testRideForm.model}
                  </p>
                  <p>
                    <strong>PIN Code:</strong> {testRideForm.pinCode || '—'}
                  </p>
                  <p>
                    <strong>Date:</strong> {testRideForm.preferredDate || 'Flexible'}
                  </p>
                  <p>
                    <strong>Name:</strong> {testRideForm.name || '—'}
                  </p>
                  <p>
                    <strong>Phone:</strong> {testRideForm.phone || '—'}
                  </p>
                  <p>
                    <strong>Email:</strong> {testRideForm.email || '—'}
                  </p>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setTestRideStep(2)}
                    className="w-1/3 cursor-pointer rounded-full border border-[#D1D8CE] py-3 text-[14px] font-medium text-[#1D2823]"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-2/3 cursor-pointer rounded-full bg-[#1F3B2B] py-3 text-[14px] font-medium text-white"
                  >
                    Done (Test Mode)
                  </button>
                </div>
              </div>
            )}

            <p className="mt-4 text-center text-[12px] text-[#7A8678]">
              Preview only · No personal details are saved
            </p>
          </div>
        </div>
      )}
    </>
  );
}