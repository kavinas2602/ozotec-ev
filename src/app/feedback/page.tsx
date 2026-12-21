"use client";

import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import SupportFeedbackForm from "@/components/shared/SupportFeedbackForm";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    id: "video-1",
    label: "Early customer story 01",
    videoSrc: "",
    embedUrl: "",
  },
  {
    id: "video-2",
    label: "Early customer story 02",
    videoSrc: "",
    embedUrl: "",
  },
  {
    id: "video-3",
    label: "Early customer story 03",
    videoSrc: "",
    embedUrl: "",
  },
];

export default function FeedbackPage() {
  const scrollToFeedbackForm = () => {
    document
      .getElementById("feedback-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200`}
    >
      {/* 1. Hero Section */}
      <section className="w-full border-b border-[#E5E9DF] dark:border-white/20 bg-[#EEF2EB] dark:bg-neutral-950 py-16 sm:py-20 transition-colors duration-200">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[680px]">
            <span className="mb-4 block text-[12px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              RIDER STORIES &amp; FEEDBACK
            </span>

            <h1 className="mb-5 text-[44px] font-medium leading-[1.08] tracking-[-0.03em] text-neutral-950 dark:text-white sm:text-[58px]">
              Real rides.
              <span className="block text-[#1F4532] dark:text-[#52B788]">
                Honest feedback.
              </span>
            </h1>

            <p className="mb-8 max-w-[560px] text-[15.5px] leading-[1.65] text-neutral-600 dark:text-white sm:text-[17px]">
              Hear from our earliest Ozotec riders, and share your own
              experience to help us keep improving every journey.
            </p>

            <button
              type="button"
              onClick={scrollToFeedbackForm}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1F4532] dark:bg-[#52B788] px-7 py-3.5 text-[13.5px] font-semibold text-white dark:text-black transition hover:-translate-y-0.5 hover:bg-[#163425] dark:hover:bg-[#40916C]"
            >
              Share your feedback
            </button>
          </div>
        </div>
      </section>

      {/* 2. Early Customer Videos Section (3 Slots) */}
      <section className="w-full pt-16 pb-4 sm:pt-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-[680px]">
            <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              EARLY CUSTOMERS
            </span>
            <h2 className="mb-2.5 text-[32px] font-medium leading-[1.15] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[40px]">
              Stories from the first riders.
            </h2>
            <p className="text-[14.5px] leading-[1.65] text-neutral-600 dark:text-white">
              A quick look at how early Ozotec EV owners experience their
              everyday commute.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CUSTOMER_VIDEOS.map((item) => (
              <div
                key={item.id}
                className="relative aspect-video w-full overflow-hidden rounded-[22px] border border-neutral-200 dark:border-2 dark:border-white/30 bg-neutral-100 dark:bg-black transition-colors duration-200"
              >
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
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                    <div className="grid h-14 w-14 place-items-center rounded-full border border-neutral-300 dark:border-white/30 bg-white dark:bg-neutral-950 text-[#1F4532] dark:text-[#52B788] shadow-xs">
                      <svg
                        className="ml-0.5 h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <span className="text-[13px] font-medium text-neutral-600 dark:text-white">
                      {item.label}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Shared Inline Feedback Form */}
      <div className="pb-16">
        <SupportFeedbackForm variant="feedback" />
      </div>
    </main>
  );
}