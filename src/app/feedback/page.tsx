'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import {
  Check,
  ChevronDown,
  LocateFixed,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import AnimatedContent from '@/components/reactbits/AnimatedContent';
import SplitText from '@/components/reactbits/SplitText';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

interface CustomerVideo {
  id: string;
  label: string;
  /** Add a local path like "/videos/customer-1.mp4" or leave empty for placeholder */
  videoSrc: string;
  /** Or add a YouTube embed URL like "https://www.youtube.com/embed/VIDEO_ID" */
  embedUrl: string;
  /** Optional thumbnail image for local video */
  poster?: string;
}

const CUSTOMER_VIDEOS: CustomerVideo[] = [
  {
    id: 'video-1',
    label: 'Early customer story 01',
    videoSrc: '',
    embedUrl: '',
  },
  {
    id: 'video-2',
    label: 'Early customer story 02',
    videoSrc: '',
    embedUrl: '',
  },
  {
    id: 'video-3',
    label: 'Early customer story 03',
    videoSrc: '',
    embedUrl: '',
  },
];

const OFFICIAL_MODELS = [
  'Flio Neo',
  'Flio Pro',
  'Flio Max',
  'Bheem Plus Shakthi',
] as const;

const FEEDBACK_CATEGORIES = [
  'General support',
  'Battery',
  'Motor / controller',
  'Charger',
  'Brake / tyre',
  'Spare parts',
  'Dealer experience',
  'Warranty',
  'Other',
] as const;

function MonochromeSelect({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (next: string) => void;
  options: readonly string[];
}) {
  const [open, setOpen] = useState(false);
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full">
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={label}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex h-12 w-full items-center justify-between rounded-2xl border bg-[#F3F4F6] px-4 text-left text-sm font-medium text-black transition-all ${
          open
            ? 'border-black bg-white ring-1 ring-black'
            : 'border-black/10 hover:border-black/25 hover:bg-white'
        }`}
      >
        <span className="truncate">{value}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
            open ? 'rotate-180 text-black' : ''
          }`}
        />
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 right-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-black/10 bg-white p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
        >
          {options.map((option) => {
            const isSelected = option === value;
            return (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                  isSelected
                    ? 'bg-black font-medium text-white'
                    : 'text-neutral-700 hover:bg-[#F3F4F6] hover:text-black'
                }`}
              >
                <span>{option}</span>
                {isSelected && <Check className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function FeedbackPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [model, setModel] = useState<string>(OFFICIAL_MODELS[0]);
  const [category, setCategory] = useState<string>(FEEDBACK_CATEGORIES[0]);
  const [details, setDetails] = useState('');
  const [locationMode, setLocationMode] = useState<'gps' | 'address'>('gps');
  const [address, setAddress] = useState('');
  const [coordsLabel, setCoordsLabel] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const scrollToFeedbackForm = () => {
    document
      .getElementById('feedback-form')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCaptureLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setCoordsLabel('Geolocation is not supported on this device.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoordsLabel(
          `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`
        );
        setLocating(false);
      },
      () => {
        setCoordsLabel('Could not read GPS. Switch to Enter address.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !details.trim()) return;
    setSubmitted(true);
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-[#F3F4F6] text-neutral-600 antialiased`}
    >
      {/* 1. Hero Section */}
      <section className="w-full bg-[#F3F4F6] py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <AnimatedContent
            distance={35}
            direction="vertical"
            duration={0.7}
            className="max-w-[680px]"
          >
            <span className="mb-4 block text-[12px] font-semibold uppercase tracking-[0.18em] text-black/60">
              Rider stories &amp; feedback
            </span>

            <h1 className="mb-5 text-[44px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[58px]">
              <SplitText
                text="Real rides."
                className="block text-black"
                delay={30}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
              <SplitText
                text="Honest feedback."
                className="block text-neutral-500"
                delay={40}
                duration={0.6}
                ease="power3.out"
                threshold={0.1}
                textAlign="left"
              />
            </h1>

            <p className="mb-8 max-w-[560px] text-[15.5px] leading-[1.65] text-neutral-600 sm:text-[17px]">
              Hear from our earliest Ozotec riders, and share your own
              experience across Flio Neo, Flio Pro, Flio Max, or Bheem Plus
              Shakthi.
            </p>

            <button
              type="button"
              onClick={scrollToFeedbackForm}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-black px-7 py-3.5 text-[13.5px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-neutral-800"
            >
              Share your feedback
            </button>
          </AnimatedContent>
        </div>
      </section>

      {/* 2. Early Customer Videos Section */}
      <section className="w-full bg-neutral-200/80 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-[680px]">
            <span className="mb-2.5 block text-[11.5px] font-semibold uppercase tracking-[0.18em] text-black/60">
              Early customers
            </span>
            <h2 className="mb-2.5 text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-black sm:text-[40px]">
              <SplitText
                text="Stories from the first riders."
                className="block"
                delay={25}
                duration={0.55}
                ease="power3.out"
                threshold={0.15}
                textAlign="left"
              />
            </h2>
            <p className="text-[14.5px] leading-[1.65] text-neutral-600">
              A quick look at how early Ozotec EV owners experience their
              everyday commute.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_VIDEOS.map((item, idx) => (
              <AnimatedContent
                key={item.id}
                distance={35}
                direction="vertical"
                duration={0.65}
                delay={idx * 0.08}
                threshold={0.12}
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-[22px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  {item.embedUrl ? (
                    <iframe
                      src={item.embedUrl}
                      title={item.label}
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : item.videoSrc ? (
                    <video
                      src={item.videoSrc}
                      poster={item.poster}
                      controls
                      preload="metadata"
                      className="h-full w-full object-cover grayscale"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white p-6 text-center">
                      <div className="grid h-14 w-14 place-items-center rounded-full bg-[#F3F4F6] text-black">
                        <svg
                          className="ml-0.5 h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="text-[13px] font-medium text-neutral-700">
                        {item.label}
                      </span>
                    </div>
                  )}
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Feedback Form Section */}
      <section
        id="feedback-form"
        className="w-full scroll-mt-24 bg-[#F3F4F6] py-16 sm:py-20"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Editorial Column */}
            <div className="rounded-[24px] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
              <span className="mb-3 block text-[11.5px] font-semibold uppercase tracking-[0.18em] text-neutral-400">
                Feedback
              </span>
              <h2 className="text-3xl font-medium tracking-[-0.025em] text-black">
                Share your feedback
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Share your details, choose your vehicle model and category, and
                describe what happened so our team can route your request.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#F3F4F6] p-4 text-xs leading-relaxed text-neutral-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-black" />
                <p>
                  <strong className="font-semibold text-black">
                    Privacy &amp; safety:
                  </strong>{' '}
                  Never enter OTPs, passwords, bank, card, UPI, Aadhaar, PAN,
                  or identity-document numbers.
                </p>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="rounded-[24px] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8 lg:col-span-8">
              {submitted ? (
                <div className="space-y-4 py-8">
                  <span className="inline-flex rounded-full bg-[#F3F4F6] px-3 py-1 text-xs font-semibold text-black">
                    Submitted
                  </span>
                  <h3 className="text-2xl font-medium tracking-[-0.02em] text-black">
                    Thank you for your feedback.
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-neutral-600">
                    Your note regarding{' '}
                    <span className="font-medium text-black">{model}</span> (
                    {category}) has been recorded for follow-up.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDetails('');
                    }}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
                  >
                    Submit another response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* 1. Contact details */}
                  <div className="space-y-4 border-b border-black/10 pb-8">
                    <h3 className="text-base font-medium text-black">
                      1. Contact details
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="h-12 w-full rounded-2xl border border-black/10 bg-[#F3F4F6] px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                          Mobile number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="h-12 w-full rounded-2xl border border-black/10 bg-[#F3F4F6] px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="max-w-md">
                      <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                        Email <span className="text-neutral-400">(optional)</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="h-12 w-full rounded-2xl border border-black/10 bg-[#F3F4F6] px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 2. Model & Category */}
                  <div className="space-y-4 border-b border-black/10 pb-8">
                    <h3 className="text-base font-medium text-black">
                      2. Model &amp; category *
                    </h3>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                          Vehicle model
                        </label>
                        <MonochromeSelect
                          label="Vehicle model"
                          name="model"
                          value={model}
                          onChange={setModel}
                          options={OFFICIAL_MODELS}
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-neutral-700">
                          Category
                        </label>
                        <MonochromeSelect
                          label="Feedback category"
                          name="category"
                          value={category}
                          onChange={setCategory}
                          options={FEEDBACK_CATEGORIES}
                        />
                      </div>
                    </div>
                  </div>

                  {/* 3. Details */}
                  <div className="space-y-3 border-b border-black/10 pb-8">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-medium text-black">
                        3. Details *
                      </h3>
                      <span className="text-xs text-neutral-400">
                        {details.length}/800
                      </span>
                    </div>
                    <textarea
                      required
                      maxLength={800}
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Describe the issue, when it happened, and any display messages."
                      className="w-full rounded-2xl border border-black/10 bg-[#F3F4F6] p-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
                    />
                  </div>

                  {/* 4. Location */}
                  <div className="space-y-4">
                    <h3 className="text-base font-medium text-black">
                      4. Location
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setLocationMode('gps')}
                        className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-colors ${
                          locationMode === 'gps'
                            ? 'border-black bg-black text-white'
                            : 'border-black/10 bg-[#F3F4F6] text-black hover:bg-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-sm font-medium">
                          <LocateFixed className="h-4 w-4" />
                          Use current location
                        </span>
                        <span
                          className={`mt-1 text-xs ${
                            locationMode === 'gps'
                              ? 'text-white/75'
                              : 'text-neutral-500'
                          }`}
                        >
                          Fastest when you are at the service location.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setLocationMode('address')}
                        className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-colors ${
                          locationMode === 'address'
                            ? 'border-black bg-black text-white'
                            : 'border-black/10 bg-[#F3F4F6] text-black hover:bg-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-sm font-medium">
                          <MapPin className="h-4 w-4" />
                          Enter address
                        </span>
                        <span
                          className={`mt-1 text-xs ${
                            locationMode === 'address'
                              ? 'text-white/75'
                              : 'text-neutral-500'
                          }`}
                        >
                          Use when location permission is unavailable.
                        </span>
                      </button>
                    </div>

                    {locationMode === 'gps' ? (
                      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#F3F4F6] px-4 py-3.5">
                        <span className="text-xs text-neutral-600">
                          {coordsLabel
                            ? `Captured: ${coordsLabel}`
                            : 'Capture your current GPS position.'}
                        </span>
                        <button
                          type="button"
                          onClick={handleCaptureLocation}
                          disabled={locating}
                          className="cursor-pointer rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-black transition hover:bg-black hover:text-white disabled:opacity-50"
                        >
                          {locating ? 'Locating…' : 'Capture location'}
                        </button>
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street, area, city, PIN code"
                        className="h-12 w-full rounded-2xl border border-black/10 bg-[#F3F4F6] px-4 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:bg-white focus:outline-none"
                      />
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center rounded-full bg-black px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                    >
                      Submit feedback
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}