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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={handleClose}
    >
      <div
        className="relative flex w-full max-w-[460px] max-h-[92dvh] flex-col overflow-y-auto rounded-[28px] bg-white dark:bg-neutral-950 px-7 pt-8 pb-8 shadow-2xl border border-neutral-200 dark:border-neutral-800 sm:px-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white transition hover:bg-neutral-200 dark:hover:bg-neutral-800"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="mb-2 block text-[11px] font-semibold tracking-[0.14em] uppercase text-neutral-500 dark:text-neutral-400">
          EXPLORE THE EXPERIENCE
        </span>
        <h2 className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-black dark:text-white">
          {isReserve ? 'Reserve your Ozotec' : 'Book a test ride'}
        </h2>
        <p className="mb-5 text-[14px] text-neutral-600 dark:text-neutral-400">
          Tell us a little about your plans. We&apos;ll help you find your fit.
        </p>

        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-4 py-3 text-[13px] leading-[1.45] text-neutral-700 dark:text-neutral-300">
          <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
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
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-semibold transition-colors ${
                  step === s.num
                    ? 'bg-black text-white dark:bg-white dark:text-black'
                    : 'border border-neutral-300 dark:border-neutral-700 text-neutral-500 dark:text-neutral-400'
                }`}
              >
                {s.num}
              </span>
              <span
                className={
                  step === s.num
                    ? 'text-black dark:text-white'
                    : 'text-neutral-400 dark:text-neutral-500'
                }
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-[13.5px] font-medium text-black dark:text-white">
                Which Ozotec feels like you?
              </label>
              <select
                value={form.model}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, model: e.target.value }))
                }
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white outline-none focus:border-black dark:focus:border-white"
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
              <label className="mb-1.5 block text-[13.5px] font-medium text-black dark:text-white">
                Your PIN code *
              </label>
              <input
                type="text"
                placeholder="e.g. 641659"
                value={form.pinCode}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, pinCode: e.target.value }))
                }
                className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-black dark:focus:border-white"
              />
              <p className="mt-1 text-[12px] text-neutral-500 dark:text-neutral-400">
                Helps us connect you with the right team.
              </p>
            </div>

            {/* Hide preferred date when in Reserve mode */}
            {!isReserve && (
              <div>
                <label className="mb-1.5 block text-[13.5px] font-medium text-black dark:text-white">
                  Preferred date{' '}
                  <span className="font-normal text-neutral-400 dark:text-neutral-500">
                    optional
                  </span>
                </label>
                <input
                  type="date"
                  value={form.preferredDate}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, preferredDate: e.target.value }))
                  }
                  className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white outline-none focus:border-black dark:focus:border-white"
                />
                <p className="mt-1 text-[12px] text-neutral-500 dark:text-neutral-400">
                  Your preferred date is a request, subject to availability.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(2)}
              className="mt-2 w-full cursor-pointer rounded-full bg-black dark:bg-white py-3.5 text-[14.5px] font-medium text-white dark:text-black transition hover:opacity-90"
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
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-black dark:focus:border-white"
            />
            <input
              type="tel"
              placeholder="Phone number *"
              value={form.phone}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-black dark:focus:border-white"
            />
            <input
              type="email"
              placeholder="Email address *"
              value={form.email}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, email: e.target.value }))
              }
              className="w-full rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-[14px] text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 outline-none focus:border-black dark:focus:border-white"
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
                className="w-1/3 cursor-pointer rounded-full border border-neutral-300 dark:border-neutral-700 py-3 text-[14px] font-medium text-black dark:text-white transition hover:bg-neutral-100 dark:hover:bg-neutral-900"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!form.agreeContact}
                onClick={() => setStep(3)}
                className="w-2/3 cursor-pointer rounded-full bg-black dark:bg-white py-3 text-[14px] font-medium text-white dark:text-black transition hover:opacity-90 disabled:opacity-40"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="space-y-2 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 p-4 text-[13.5px] text-black dark:text-white">
              <p>
                <strong>Type:</strong>{' '}
                {isReserve ? 'Reservation enquiry' : 'Test ride'}
              </p>
              <p>
                <strong>Model:</strong> {form.model}
              </p>
              <p>
                <strong>PIN Code:</strong> {form.pinCode || '—'}
              </p>
              {!isReserve && (
                <p>
                  <strong>Date:</strong> {form.preferredDate || 'Flexible'}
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
                className="w-1/3 cursor-pointer rounded-full border border-neutral-300 dark:border-neutral-700 py-3 text-[14px] font-medium text-black dark:text-white transition hover:bg-neutral-100 dark:hover:bg-neutral-900"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="w-2/3 cursor-pointer rounded-full bg-black dark:bg-white py-3 text-[14px] font-medium text-white dark:text-black transition hover:opacity-90"
              >
                Done (Test Mode)
              </button>
            </div>
          </div>
        )}

        <p className="mt-4 text-center text-[12px] text-neutral-400 dark:text-neutral-500">
          Preview only · No personal details are saved
        </p>
      </div>
    </div>
  );
}