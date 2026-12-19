'use client';

import { useState, useEffect } from 'react';
import { FlaskConical, X } from 'lucide-react';
import ConsentCheckboxes from '@/components/shell/ConsentCheckboxes';

interface TestRideModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultModel?: string;
  vehicles?: { slug?: string; name: string }[];
  mode?: 'test-ride' | 'reserve';
}

export default function TestRideModal({
  isOpen,
  onClose,
  defaultModel = 'Help me choose',
  vehicles = [],
  mode = 'test-ride',
}: TestRideModalProps) {
  const isReserve = mode === 'reserve';
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    model: defaultModel,
    pinCode: '',
    preferredDate: '',
    name: '',
    phone: '',
    email: '',
    agreeContact: false,
    agreeOffers: false,
  });

  // Keep selected model synced when opening from different pages
  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...prev, model: defaultModel }));
      setStep(1);
    }
  }, [isOpen, defaultModel]);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={handleClose}
    >
      <div
        className="relative flex w-full max-w-[460px] max-h-[92dvh] flex-col overflow-y-auto rounded-[28px] bg-white px-7 pt-8 pb-8 shadow-2xl sm:px-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#F3F5F2] text-[#1D2823] transition hover:bg-[#E4EADF]"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#5C6955]">
          EXPLORE THE EXPERIENCE
        </span>
        <h2 className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-[#1D2823]">
          {isReserve ? 'Reserve your Ozotec' : 'Book a test ride'}
        </h2>
        <p className="mb-5 text-[14px] text-[#5C6955]">
          Tell us a little about your plans. We'll help you find your fit.
        </p>

        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-[#E4EADF] bg-[#F3F7EC] px-4 py-3 text-[13px] leading-[1.45] text-[#4B5849]">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-[#5C6955]" />
          <span>
            Test mode. This form won't send your details or create a real booking.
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
                  step === s.num
                    ? 'bg-[#1F3B2B] text-white'
                    : 'border border-[#D1D8CE] text-[#5C6955]'
                }`}
              >
                {s.num}
              </span>
              <span className={step === s.num ? 'text-[#1D2823]' : 'text-[#7A8678]'}>
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                Which Ozotec feels like you?
              </label>
              <select
                value={form.model}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, model: e.target.value }))
                }
                className="w-full rounded-xl border border-[#1F3B2B] bg-white px-4 py-3 text-[14px] text-[#1D2823] outline-none"
              >
                <option value="Help me choose">Help me choose</option>
                {vehicles.length > 0 ? (
                  vehicles.map((v) => (
                    <option key={v.slug ?? v.name} value={v.name}>
                      {v.name}
                    </option>
                  ))
                ) : (
                  <>
                    <option value="Flio Pro V2">Flio Pro V2</option>
                    <option value="Flio Neo">Flio Neo</option>
                    <option value="Flio Max">Flio Max</option>
                    <option value="Bheem">Bheem</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                Your PIN code *
              </label>
              <input
                type="text"
                placeholder="e.g. 641659"
                value={form.pinCode}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, pinCode: e.target.value }))
                }
                className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
              />
              <p className="mt-1 text-[12px] text-[#5C6955]">
                Helps us connect you with the right team.
              </p>
            </div>

            {/* Hide preferred date when in Reserve mode */}
            {!isReserve && (
              <div>
                <label className="mb-1.5 block text-[13.5px] font-medium text-[#1D2823]">
                  Preferred date{' '}
                  <span className="font-normal text-[#7A8678]">optional</span>
                </label>
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, preferredDate: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
                />
                <p className="mt-1 text-[12px] text-[#5C6955]">
                  Your preferred date is a request, subject to availability.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-2 w-full cursor-pointer rounded-full bg-[#1F3B2B] py-3.5 text-[14.5px] font-medium text-white transition hover:opacity-95"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Full name *"
              value={form.name}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
            />
            <input
              type="tel"
              placeholder="Phone number *"
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
            />
            <input
              type="email"
              placeholder="Email address *"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full rounded-xl border border-[#D1D8CE] px-4 py-3 text-[14px] text-[#1D2823] outline-none focus:border-[#1F3B2B]"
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
                className="w-1/3 cursor-pointer rounded-full border border-[#D1D8CE] py-3 text-[14px] font-medium text-[#1D2823]"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!form.agreeContact}
                onClick={() => setStep(3)}
                className="w-2/3 cursor-pointer rounded-full bg-[#1F3B2B] py-3 text-[14px] font-medium text-white disabled:opacity-50"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2 rounded-2xl border border-[#E4EADF] bg-[#F8FAF7] p-4 text-[13.5px] text-[#1D2823]">
              <p><strong>Type:</strong> {isReserve ? 'Reservation enquiry' : 'Test ride'}</p>
              <p><strong>Model:</strong> {form.model}</p>
              <p><strong>PIN Code:</strong> {form.pinCode || '—'}</p>
              {!isReserve && (
                <p><strong>Date:</strong> {form.preferredDate || 'Flexible'}</p>
              )}
              <p><strong>Name:</strong> {form.name || '—'}</p>
              <p><strong>Phone:</strong> {form.phone || '—'}</p>
              <p><strong>Email:</strong> {form.email || '—'}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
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
  );
}