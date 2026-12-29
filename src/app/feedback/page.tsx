"use client";

import React from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import SupportFeedbackForm from "@/components/shared/SupportFeedbackForm";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";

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
            <span className="mb-4 block text-[12px] font-semibold tracking-[0.18em] uppercase text-black/60">
              RIDER STORIES &amp; FEEDBACK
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
              experience to help us keep improving every journey.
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

      {/* 2. Early Customer Videos Section (3 Slots) */}
      <section className="w-full bg-neutral-200/80 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-9 max-w-[680px]">
            <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-black/60">
              EARLY CUSTOMERS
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
                      <div className="grid h-14 w-14 place-items-center rounded-full bg-neutral-100 text-black">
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

      {/* 3. Shared Inline Feedback Form */}
      <AnimatedContent
        distance={35}
        direction="vertical"
        duration={0.7}
        threshold={0.1}
        className="w-full bg-[#F3F4F6] py-16"
      >
        <SupportFeedbackForm variant="feedback" />
      </AnimatedContent>
    </main>
  );
}