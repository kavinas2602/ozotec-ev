'use client';

import { useState } from 'react';
import { FlaskConical, X } from 'lucide-react';
import ConsentCheckboxes from '@/components/shell/ConsentCheckboxes';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedConfig: string; // e.g. "Flio Pro V2 · Graphene 48V · 48 V"
}

export default function QuoteModal({
  isOpen,
  onClose,
  selectedConfig,
}: QuoteModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState({
    pinCode: '',
    notes: '',
    name: '',
    phone: '',
    email: '',
    agreeContact: false,
    agreeOffers: false,
  });

  if (!isOpen) return null;

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D2823]/45 p-4 backdrop-blur-[3px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={handleClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] bg-white shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F4F6F1] text-[#1D2823] transition hover:bg-[#E7ECE2]"
        >
          <X className="h-5 w-5 stroke-[1.8]" />
        </button>

        <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
          <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
            Explore the experience
          </span>
          <h2
            id="quote-modal-title"
            className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1D2823] sm:text-[28px]"
          >
            Get a price & finance quote
          </h2>
          <p className="mb-5 text-[14px] text-[#5C6955]">
            Tell us a little about your plans. We'll help you find your fit.
          </p>

          {/* Test Mode Banner */}
          <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] bg-[#F3F7EC] px-4 py-3.5 text-[13.5px] leading-[1.5] text-[#4B5849]">
            <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6955]" />
            <span>
              Test mode. This form won't send your details or create a real
              booking.
            </span>
          </div>

          {/* 3-Step Indicator */}
          <div className="mb-7 flex items-center justify-between gap-2">
            {[
              { id: 1 as const, label: 'Your plans' },
              { id: 2 as const, label: 'Your details' },
              { id: 3 as const, label: 'Review' },
            ].map((s) => {
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                      isActive || isDone
                        ? 'bg-[#1F3B2B] text-white'
                        : 'border border-[#D5DDD1] bg-[#F4F6F1] text-[#5C6955]'
                    }`}
                  >
                    {s.id}
                  </span>
                  <span
                    className={`text-[13px] font-medium ${
                      isActive ? 'text-[#1F3B2B]' : 'text-[#6D796B]'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Step 1: Selected Configuration + PIN + Notes */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <p className="mb-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C6955]">
                  Selected configuration
                </p>
                <p className="text-[15px] font-semibold text-[#1D2823]">
                  {selectedConfig || 'Standard Configuration'}
                </p>
                <p className="mt-1 text-[12.5px] text-[#5C6955]">
                  Your selected pricing configuration is included in the request
                  below.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-pin"
                  className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                >
                  Your PIN code *
                </label>
                <input
                  id="quote-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="e.g. 641659"
                  value={form.pinCode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      pinCode: e.target.value.replace(/\D/g, ''),
                    }))
                  }
                  className="w-full rounded-2xl border border-[#DCE2D8] bg-white px-4 py-3.5 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none transition focus:border-[#1F3B2B]"
                />
                <p className="mt-2 text-[12.5px] text-[#5C6955]">
                  Helps us connect you with the right team.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="mb-2 block text-[14px] font-medium text-[#1D2823]"
                >
                  How can we help?{' '}
                  <span className="font-normal text-[#6D796B]">optional</span>
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  placeholder="Tell us what you need help with."
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full resize-y rounded-2xl border border-[#4B634E] bg-white px-4 py-3 text-[15px] text-[#1D2823] placeholder-[#8A9585] outline-none ring-1 ring-[#4B634E]/20 transition focus:border-[#1F3B2B]"
                />
              </div>

              <button
                type="button"
                disabled={form.pinCode.length < 6}
                onClick={() => setStep(2)}
                className="w-full cursor-pointer rounded-full bg-[#1F3B2B] py-3.5 text-[14.5px] font-semibold text-white transition hover:bg-[#162C20] disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          )}

          {/* Step 2: Your Details + Terms & Conditions */}
          {step === 2 && (
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Full name *"
                value={form.name}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, name: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] px-4 py-3.5 text-[15px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
              />
              <input
                type="tel"
                placeholder="Phone number *"
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] px-4 py-3.5 text-[15px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
              />
              <input
                type="email"
                placeholder="Email address *"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full rounded-2xl border border-[#DCE2D8] px-4 py-3.5 text-[15px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
              />

              <ConsentCheckboxes
                agreeContact={form.agreeContact}
                agreeOffers={form.agreeOffers}
                onChange={(field, value) =>
                  setForm((prev) => ({ ...prev, [field]: value }))
                }
              />

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 cursor-pointer rounded-full border border-[#DCE2D8] py-3.5 text-[14px] font-medium text-[#1D2823]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!form.agreeContact}
                  onClick={() => setStep(3)}
                  className="w-2/3 cursor-pointer rounded-full bg-[#1F3B2B] py-3.5 text-[14px] font-semibold text-white disabled:opacity-50"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2 rounded-2xl border border-[#E4EADF] bg-[#F8FAF7] p-4 text-[13.5px] text-[#1D2823]">
                <p>
                  <strong>Configuration:</strong> {selectedConfig}
                </p>
                <p>
                  <strong>PIN Code:</strong> {form.pinCode || '—'}
                </p>
                {form.notes && (
                  <p>
                    <strong>Notes:</strong> {form.notes}
                  </p>
                )}
                <p>
                  <strong>Name:</strong> {form.name || '—'}
                </p>
                <p>
                  <strong>Phone:</strong> {form.phone || '—'}
                </p>
                <p>
                  <strong>Email:</strong> {form.email || '—'}
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 cursor-pointer rounded-full border border-[#DCE2D8] py-3.5 text-[14px] font-medium text-[#1D2823]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-2/3 cursor-pointer rounded-full bg-[#1F3B2B] py-3.5 text-[14px] font-semibold text-white"
                >
                  Done (Test Mode)
                </button>
              </div>
            </div>
          )}

          <p className="mt-4 text-center text-[12px] text-[#6D796B]">
            Preview only · No personal details are saved
          </p>
        </div>
      </div>
    </div>
  );
}