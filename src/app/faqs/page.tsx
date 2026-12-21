"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

type TopicId =
  | "all"
  | "range-ownership"
  | "buying-booking"
  | "charging"
  | "battery-care"
  | "service-warranty"
  | "troubleshooting";

interface TopicMeta {
  id: Exclude<TopicId, "all">;
  label: string;
  subtitle: string;
}

interface FaqEntry {
  id: string;
  topicId: Exclude<TopicId, "all">;
  question: string;
  answer: string;
}

const TOPICS: TopicMeta[] = [
  {
    id: "range-ownership",
    label: "Range & ownership",
    subtitle:
      "Understand electric riding and the factors behind your everyday range.",
  },
  {
    id: "buying-booking",
    label: "Buying & booking",
    subtitle: "Plan your purchase, commercial use and future upgrades.",
  },
  {
    id: "charging",
    label: "Charging",
    subtitle:
      "Get familiar with home charging, your charger and a suitable power supply.",
  },
  {
    id: "battery-care",
    label: "Battery care",
    subtitle: "Everyday habits that help you care for your battery.",
  },
  {
    id: "service-warranty",
    label: "Service & warranty",
    subtitle:
      "Know your maintenance schedule and where warranty guidance applies.",
  },
  {
    id: "troubleshooting",
    label: "Troubleshooting",
    subtitle:
      "Understand warning signs and when to contact an authorised service team.",
  },
];

const ALL_FAQS: FaqEntry[] = [
  // Range & ownership (4)
  {
    id: "how-ev-works",
    topicId: "range-ownership",
    question: "How does an electric two-wheeler work?",
    answer:
      "An EV stores electrical energy in a battery. The motor uses that energy to move the vehicle when you turn the throttle, so you charge the battery instead of filling a petrol tank.",
  },
  {
    id: "range-differs",
    topicId: "range-ownership",
    question: "Why does my range differ from another rider’s?",
    answer:
      "Rider and passenger weight, riding style, tyre pressure, road conditions, battery age and maintenance all affect range. Compare vehicles under similar conditions and use your own regular route to understand the range you can expect.",
  },
  {
    id: "published-range",
    topicId: "range-ownership",
    question: "Will I always achieve the published range?",
    answer:
      "Published IDC range is measured under test conditions. Your actual range can change with the battery’s age, road conditions, load and riding style. Check the range specification for your exact model and variant.",
  },
  {
    id: "range-battery-age",
    topicId: "range-ownership",
    question: "Does range change as the battery gets older?",
    answer:
      "Yes. Battery capacity gradually decreases with age and use, which can reduce the distance available from a full charge. Follow the charging and maintenance guidance for your vehicle.",
  },

  // Buying & booking (3)
  {
    id: "book-no-dealership",
    topicId: "buying-booking",
    question: "Can I book if there is no Ozotec dealership in my city?",
    answer:
      "Ozotec’s published booking guidance requires a dealership in your city for an online booking. If your location is not yet served, register your interest so the team can advise you about availability.",
  },
  {
    id: "commercial-work",
    topicId: "buying-booking",
    question: "Can I use an Ozotec EV for commercial work?",
    answer:
      "Commercial use may have different insurance, policy and warranty terms from personal use. Confirm the requirements for your vehicle and intended use with Ozotec and your insurance provider before purchase.",
  },
  {
    id: "add-new-features",
    topicId: "buying-booking",
    question: "Can I add new features to an older Ozotec vehicle?",
    answer:
      "Some upgrades can be fitted to older vehicles, while others depend on compatibility. Your nearest Ozotec dealer can check which upgrades are suitable for your model.",
  },

  // Charging (7)
  {
    id: "charge-at-home",
    topicId: "charging",
    question: "How do I charge my Ozotec EV at home?",
    answer:
      "Use the charger supplied or approved for your vehicle and a properly earthed power supply. Ozotec’s guidance for Flio and Bheem specifies a standard 220 V, 15 A, three-pin earthed socket. Check your model’s owner manual and have the charging supply checked by a qualified electrician.",
  },
  {
    id: "charge-in-rain",
    topicId: "charging",
    question: "Can I charge my vehicle in the rain?",
    answer:
      "Ozotec advises against charging in the rain. Keep the charger, connectors and charging area dry, and charge in a cool, protected location. Follow the charging instructions and equipment requirements for your model.",
  },
  {
    id: "normal-domestic-supply",
    topicId: "charging",
    question: "Can I use a normal domestic electricity supply?",
    answer:
      "Yes, provided the supply is stable, properly earthed and suitable for the charger. Ozotec recommends surge protection and appropriate power conditioning where needed.",
  },
  {
    id: "stable-conditioned-supply",
    topicId: "charging",
    question: "What does a stable, conditioned power supply mean?",
    answer:
      "The supply should maintain a steady voltage, have proper earthing, and be protected against surges and electrical interference. Ask a qualified electrician to assess the charging point and suitable protection for your premises.",
  },
  {
    id: "electrical-protection",
    topicId: "charging",
    question: "Will electrical protection prevent every possible fault?",
    answer:
      "No. Correct earthing and suitable surge and voltage protection can reduce the risk, but they cannot guarantee protection from every electrical fault.",
  },
  {
    id: "unplug-when-complete",
    topicId: "charging",
    question: "Should I unplug the charger when charging is complete?",
    answer:
      "Yes. The charger and Battery Management System help prevent overcharging, but Ozotec advises disconnecting the charger when charging is complete to reduce electrical risk.",
  },
  {
    id: "charger-checked-servicing",
    topicId: "charging",
    question: "Does my charger need to be checked during servicing?",
    answer:
      "Yes. Ask the authorised service team to inspect the charger during scheduled vehicle service. Charging with poor earthing or an unsuitable supply can damage electrical components.",
  },

  // Battery care (6)
  {
    id: "battery-last-longer",
    topicId: "battery-care",
    question: "How can I help my battery last longer?",
    answer:
      "Follow the charging and servicing instructions in your owner manual. Use a suitable, properly earthed power supply, avoid overloading, and keep up with scheduled inspections.",
  },
  {
    id: "overloading-battery-life",
    topicId: "battery-care",
    question: "Can overloading affect battery life?",
    answer:
      "Yes. Carrying more than the recommended load puts extra stress on the battery and can increase its temperature. Stay within the rated load limit for your exact vehicle.",
  },
  {
    id: "after-an-accident",
    topicId: "battery-care",
    question: "What should I do after an accident?",
    answer:
      "Have the vehicle inspected by an authorised service centre, even if it appears to run normally. An inspection can identify damage to the battery or electrical components.",
  },
  {
    id: "unused-for-a-while",
    topicId: "battery-care",
    question: "How should I care for an EV that will be unused for a while?",
    answer:
      "Batteries slowly discharge during storage. Keep the battery at the storage charge recommended in your model’s owner manual and check it periodically. Leaving a deeply discharged battery idle can cause permanent damage.",
  },
  {
    id: "battery-very-low",
    topicId: "battery-care",
    question: "What should I do when the battery is very low?",
    answer:
      "Recharge as soon as possible. Avoid continuing to ride after the charge display reaches zero, and do not leave the vehicle stored with a depleted battery.",
  },
  {
    id: "periodic-full-charging-lfp",
    topicId: "battery-care",
    question:
      "Why does Ozotec recommend periodic full charging for LFP batteries?",
    answer:
      "A full charge helps the Battery Management System balance the battery cells. Ozotec’s Bheem guidance recommends charging its LFP battery to 100% at least once a month; follow the instructions for your exact model and battery.",
  },

  // Service & warranty (6)
  {
    id: "need-maintenance",
    topicId: "service-warranty",
    question: "Does an electric two-wheeler still need maintenance?",
    answer:
      "Yes. EVs have fewer moving parts, but tyres, brakes, wiring, connectors, the charger and other components still need regular checks. Follow the prescribed service schedule to help maintain performance and warranty eligibility.",
  },
  {
    id: "how-often-service",
    topicId: "service-warranty",
    question: "How often should I service my vehicle?",
    answer:
      "Ozotec’s general FAQ recommends service every three months or 3,000 km, whichever comes first. The schedule can vary by model, so follow the service schedule in your owner manual.",
  },
  {
    id: "servicing-cost",
    topicId: "service-warranty",
    question: "How much will servicing cost?",
    answer:
      "The cost depends on the vehicle’s condition and the work needed. Ask your local authorised service centre for an estimate before the work begins.",
  },
  {
    id: "service-duration",
    topicId: "service-warranty",
    question: "How long will a service or repair take?",
    answer:
      "The time depends on the type of service, the diagnosis and whether the repair can be completed at the dealership. Your service team can advise on the expected turnaround after inspecting the vehicle.",
  },
  {
    id: "faults-power-supply-warranty",
    topicId: "service-warranty",
    question: "Are faults caused by the power supply covered by warranty?",
    answer:
      "Ozotec’s FAQ states that the warranty covers manufacturing defects and excludes damage caused by line faults or unsuitable charging supplies. Review the warranty document supplied with your vehicle for the applicable terms and exclusions.",
  },
  {
    id: "lower-range-warranty-claim",
    topicId: "service-warranty",
    question: "Does a lower range automatically qualify for a warranty claim?",
    answer:
      "No. Range can be affected by battery ageing, riding style, load and road conditions. Ozotec’s FAQ does not treat a range reduction alone as a warranty claim. Ask an authorised service centre to assess a suspected fault and review your vehicle’s warranty terms.",
  },

  // Troubleshooting (2)
  {
    id: "ev-stop-unexpectedly",
    topicId: "troubleshooting",
    question: "Why might my EV stop unexpectedly?",
    answer:
      "The Battery Management System may cut power if it detects a critical battery level or a fault. Wiring damage and other electrical issues can also stop the vehicle. Move to a safe location and contact an authorised service centre for assistance.",
  },
  {
    id: "flio-battery-bars-stopped",
    topicId: "troubleshooting",
    question: "My older Flio shows battery bars but has stopped. Why?",
    answer:
      "Ozotec explains that the voltage-based gauge on some Flio models may not precisely show the remaining charge of an LFP battery. Keep track of distance since the last full charge and ask an authorised service centre to check the vehicle if this occurs.",
  },
];

function FaqsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [selectedTopic, setSelectedTopic] = useState<TopicId>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) {
      setSearchInput(q);
      setSelectedTopic("all");
    }
  }, [searchParams]);

  const normalizedQuery = searchInput.trim().toLowerCase();

  const filteredFaqs = useMemo(() => {
    return ALL_FAQS.filter((faq) => {
      const matchesTopic =
        selectedTopic === "all" || faq.topicId === selectedTopic;
      const matchesQuery =
        !normalizedQuery ||
        faq.question.toLowerCase().includes(normalizedQuery) ||
        faq.answer.toLowerCase().includes(normalizedQuery);
      return matchesTopic && matchesQuery;
    });
  }, [selectedTopic, normalizedQuery]);

  const topicCounts = useMemo(() => {
    const counts: Record<TopicId, number> = {
      all: ALL_FAQS.length,
      "range-ownership": 0,
      "buying-booking": 0,
      charging: 0,
      "battery-care": 0,
      "service-warranty": 0,
      troubleshooting: 0,
    };
    ALL_FAQS.forEach((item) => {
      counts[item.topicId] += 1;
    });
    return counts;
  }, []);

  const visibleTopics = useMemo(() => {
    return TOPICS.filter((topic) =>
      filteredFaqs.some((faq) => faq.topicId === topic.id)
    );
  }, [filteredFaqs]);

  const allExpanded =
    filteredFaqs.length > 0 &&
    filteredFaqs.every((faq) => Boolean(openIds[faq.id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      filteredFaqs.forEach((faq) => {
        next[faq.id] = true;
      });
      setOpenIds(next);
    }
  };

  const handleResetFilters = () => {
    setSearchInput("");
    setSelectedTopic("all");
  };

  const handlePopularClick = (term: string) => {
    setSearchInput(term);
    setSelectedTopic("all");
    document
      .getElementById("faq-directory")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const activeTopicLabel =
    selectedTopic === "all"
      ? "to help you"
      : `in ${TOPICS.find((t) => t.id === selectedTopic)?.label.toLowerCase()}`;

  const isFiltered = selectedTopic !== "all" || normalizedQuery !== "";

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200`}
    >
      {/* 1. Hero Band */}
      <section className="w-full border-b border-[#E5E9DF] dark:border-white/20 bg-[#F1F3EC] dark:bg-neutral-950 py-16 sm:py-22 transition-colors duration-200">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Headline */}
            <div className="lg:col-span-6">
              <span className="mb-4 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                OZOTEC HELP CENTRE
              </span>

              <h1 className="mb-5 text-[44px] leading-[1.06] tracking-[-0.03em] sm:text-[58px] lg:text-[66px]">
                <span className="block font-medium text-neutral-950 dark:text-white">
                  Good questions.
                </span>
                <span className="block font-medium tracking-[-0.025em] text-[#1F4532] dark:text-[#52B788]">
                  Clear answers.
                </span>
              </h1>

              <p className="max-w-[490px] text-[15px] leading-[1.65] text-neutral-600 dark:text-white sm:text-[16px]">
                From your first electric ride to everyday ownership. Find
                answers about charging, battery care, range and keeping your
                Ozotec ready for the road.
              </p>
            </div>

            {/* Right Search Box Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[26px] border border-[#E5E8DF] dark:border-2 dark:border-white/30 bg-[#FAFBF8] dark:bg-black p-7 shadow-[0_14px_34px_rgba(29,40,35,0.035)] sm:p-9">
                <h2 className="mb-4 text-[17px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white sm:text-[18px]">
                  What would you like to know?
                </h2>

                <div className="mb-3.5 flex items-center rounded-xl border border-[#DCE1D6] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 transition focus-within:border-[#1F4532] dark:focus-within:border-[#52B788]">
                  <svg
                    className="mr-3 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search range, charging, warranty..."
                    aria-label="Search FAQs"
                    className="w-full bg-transparent text-[14px] text-neutral-950 dark:text-white outline-none placeholder:text-neutral-400 dark:placeholder:text-white/50"
                  />
                  {searchInput && (
                    <button
                      type="button"
                      onClick={() => setSearchInput("")}
                      className="ml-2 cursor-pointer text-[12px] text-neutral-500 dark:text-white/80 hover:text-neutral-950 dark:hover:text-white"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>

                <p className="mb-5 text-[12.5px] text-neutral-600 dark:text-white">
                  Search a topic or browse the categories below.
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[12.5px] text-neutral-600 dark:text-white">
                  <span>Popular:</span>
                  {[
                    { label: "Home charging", query: "home" },
                    { label: "Battery care", query: "battery" },
                    { label: "Service", query: "service" },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handlePopularClick(item.query)}
                      className="cursor-pointer font-medium text-[#1F4532] dark:text-[#52B788] underline decoration-[#1F4532]/40 dark:decoration-[#52B788]/50 underline-offset-4 transition hover:opacity-80"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Two-Column FAQ Directory */}
      <section
        id="faq-directory"
        className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Sidebar */}
          <aside className="lg:sticky lg:top-8 lg:col-span-3">
            <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              BROWSE BY TOPIC
            </span>

            <nav aria-label="FAQ topics" className="space-y-1">
              <button
                type="button"
                onClick={() => setSelectedTopic("all")}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition ${
                  selectedTopic === "all"
                    ? "bg-[#F1F3EC] dark:bg-black dark:border dark:border-[#52B788]/60 font-semibold text-[#1F4532] dark:text-[#52B788]"
                    : "font-medium text-neutral-600 dark:text-white hover:bg-[#F7F9F5] dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                <span>All questions</span>
                <span
                  className={`rounded-md px-2 py-0.5 text-[11.5px] font-medium tabular-nums ${
                    selectedTopic === "all"
                      ? "bg-white dark:bg-neutral-900 text-[#1F4532] dark:text-[#52B788] shadow-2xs"
                      : "bg-[#F3F6F1] dark:bg-white/10 text-neutral-600 dark:text-white"
                  }`}
                >
                  {topicCounts.all}
                </span>
              </button>

              {TOPICS.map((topic) => {
                const isActive = selectedTopic === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopic(topic.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition ${
                      isActive
                        ? "bg-[#F1F3EC] dark:bg-black dark:border dark:border-[#52B788]/60 font-semibold text-[#1F4532] dark:text-[#52B788]"
                        : "font-medium text-neutral-600 dark:text-white hover:bg-[#F7F9F5] dark:hover:bg-white/10 hover:text-neutral-950 dark:hover:text-white"
                    }`}
                  >
                    <span>{topic.label}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11.5px] font-medium tabular-nums ${
                        isActive
                          ? "bg-white dark:bg-neutral-900 text-[#1F4532] dark:text-[#52B788] shadow-2xs"
                          : "bg-[#F3F6F1] dark:bg-white/10 text-neutral-600 dark:text-white"
                      }`}
                    >
                      {topicCounts[topic.id]}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Prefer a conversation card */}
            <div className="mt-7 rounded-2xl border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#F8FAF7] dark:bg-black p-6">
              <div className="mb-3.5 text-[#1F4532] dark:text-[#52B788]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"
                  />
                </svg>
              </div>
              <h3 className="mb-1.5 text-[15px] font-semibold text-neutral-950 dark:text-white">
                Prefer a conversation?
              </h3>
              <p className="mb-4 text-[13px] leading-[1.6] text-neutral-600 dark:text-white">
                Our support team can help you find the next step.
              </p>
              <Link
                href="/support"
                className="inline-block text-[13px] font-semibold text-[#1F4532] dark:text-[#52B788] underline decoration-[#1F4532]/40 dark:decoration-[#52B788]/50 underline-offset-4 hover:opacity-80"
              >
                Contact support
              </Link>
            </div>
          </aside>

          {/* Right FAQ Content Column */}
          <div className="lg:col-span-9">
            {/* Top Status & Controls Bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 dark:border-white/25 pb-4">
              <p className="text-[13px] text-neutral-600 dark:text-white">
                <span className="font-semibold text-neutral-950 dark:text-white tabular-nums">
                  {filteredFaqs.length}
                </span>{" "}
                {filteredFaqs.length === 1 ? "answer" : "answers"}{" "}
                {activeTopicLabel}
              </p>

              <div className="flex items-center gap-5 text-[13px] font-medium">
                {isFiltered && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="cursor-pointer text-neutral-600 dark:text-white transition hover:text-neutral-950 dark:hover:text-[#52B788]"
                  >
                    Reset filters
                  </button>
                )}

                {filteredFaqs.length > 0 && (
                  <button
                    type="button"
                    onClick={handleToggleAll}
                    className="cursor-pointer font-semibold text-[#1F4532] dark:text-[#52B788] transition hover:underline"
                  >
                    {allExpanded ? "Collapse all" : "Expand all"}
                  </button>
                )}
              </div>
            </div>

            {/* Topic Sections & Accordions */}
            {visibleTopics.length > 0 ? (
              <div className="space-y-12">
                {visibleTopics.map((topic) => {
                  const topicQuestions = filteredFaqs.filter(
                    (faq) => faq.topicId === topic.id
                  );

                  return (
                    <div key={topic.id}>
                      <div className="mb-5">
                        <h2 className="mb-1 text-[23px] font-semibold tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[26px]">
                          {topic.label}
                        </h2>
                        <p className="text-[13.5px] text-neutral-600 dark:text-white">
                          {topic.subtitle}
                        </p>
                      </div>

                      <div className="divide-y divide-neutral-200 dark:divide-white/20 border-t border-b border-neutral-200 dark:border-white/20">
                        {topicQuestions.map((faq) => {
                          const isOpen = Boolean(openIds[faq.id]);
                          return (
                            <div key={faq.id} className="transition-colors">
                              <button
                                type="button"
                                onClick={() => toggleItem(faq.id)}
                                aria-expanded={isOpen}
                                className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                              >
                                <span className="text-[15px] font-medium tracking-[-0.01em] text-neutral-950 dark:text-white transition-colors group-hover:text-[#1F4532] dark:group-hover:text-[#52B788] sm:text-[16px]">
                                  {faq.question}
                                </span>

                                {/* Circular Animated Button */}
                                <span
                                  aria-hidden="true"
                                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
                                    isOpen
                                      ? "scale-105 border-[#1F4532] dark:border-[#52B788] bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black shadow-xs"
                                      : "border-[#D5DDD1] dark:border-white/30 bg-transparent text-[#1F4532] dark:text-[#52B788] group-hover:border-[#1F4532] dark:group-hover:border-[#52B788] group-hover:bg-[#F1F3EC] dark:group-hover:bg-white/10"
                                  }`}
                                >
                                  <svg
                                    className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${
                                      isOpen ? "rotate-180" : "rotate-0"
                                    }`}
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                  >
                                    <line x1="3.5" y1="8" x2="12.5" y2="8" />
                                    <line
                                      x1="8"
                                      y1="3.5"
                                      x2="8"
                                      y2="12.5"
                                      className={`origin-center transition-all duration-300 ease-out ${
                                        isOpen
                                          ? "scale-y-0 opacity-0"
                                          : "scale-y-100 opacity-100"
                                      }`}
                                    />
                                  </svg>
                                </span>
                              </button>

                              {/* Smooth Accordion Answer Reveal */}
                              <div
                                className={`grid transition-all duration-300 ease-out ${
                                  isOpen
                                    ? "grid-rows-[1fr] pb-5 opacity-100"
                                    : "grid-rows-[0fr] pb-0 opacity-0"
                                }`}
                              >
                                <div className="overflow-hidden">
                                  <p className="max-w-[780px] pr-12 text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                                    {faq.answer}
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#F8FAF7] dark:bg-black p-8 text-[14px] text-neutral-600 dark:text-white">
                No questions matched “{searchInput}”.{" "}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="cursor-pointer font-semibold text-[#1F4532] dark:text-[#52B788] underline"
                >
                  Show all 28 answers
                </button>
              </div>
            )}

            {/* Bottom Guidance Disclaimer Box */}
            <div className="mt-10 flex items-start gap-3.5 rounded-2xl border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#F8FAF7] dark:bg-black px-5 py-4 text-[12.5px] leading-[1.6] text-neutral-600 dark:text-white">
              <svg
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <p>
                Guidance can vary by model, battery and configuration. Follow
                your vehicle&apos;s owner manual and the warranty supplied with
                it. For a specific concern,{" "}
                <Link
                  href="/support"
                  className="font-semibold text-[#1F4532] dark:text-[#52B788] underline decoration-[#1F4532]/40 dark:decoration-[#52B788]/50 underline-offset-4 hover:opacity-80"
                >
                  speak with our support team
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Your Next Step Band */}
      <section className="w-full border-t border-[#E6ECE3] dark:border-white/20 bg-[#F1F3EC] dark:bg-neutral-950 py-18 sm:py-22 transition-colors duration-200">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="mb-2.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              YOUR NEXT STEP
            </span>
            <h2 className="text-[34px] font-medium tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[42px]">
              Keep exploring. We&apos;re here to help.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {/* Card 1 */}
            <Link
              href="/ownership"
              className="group flex min-h-[260px] flex-col justify-between rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#FAFBF8] dark:bg-black p-8 transition-all duration-300 hover:border-[#1F4532]/40 dark:hover:border-[#52B788]/60 hover:bg-white dark:hover:bg-black hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-6 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <rect x="2" y="7" width="16" height="10" rx="2" />
                    <path
                      d="M22 11v2M10 10l-2 2h3l-1 2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="mb-2.5 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Understand EV ownership
                </h3>
                <p className="text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Explore charging, range and everyday care.
                </p>
              </div>
              <span className="mt-8 text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Ownership guide
              </span>
            </Link>

            {/* Card 2 */}
            <Link
              href="/pricing"
              className="group flex min-h-[260px] flex-col justify-between rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#FAFBF8] dark:bg-black p-8 transition-all duration-300 hover:border-[#1F4532]/40 dark:hover:border-[#52B788]/60 hover:bg-white dark:hover:bg-black hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-6 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="mb-2.5 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Plan your purchase
                </h3>
                <p className="text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Review vehicle pricing and what goes into your quote.
                </p>
              </div>
              <span className="mt-8 text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Explore pricing
              </span>
            </Link>

            {/* Card 3 */}
            <Link
              href="/support"
              className="group flex min-h-[260px] flex-col justify-between rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#FAFBF8] dark:bg-black p-8 transition-all duration-300 hover:border-[#1F4532]/40 dark:hover:border-[#52B788]/60 hover:bg-white dark:hover:bg-black hover:shadow-sm sm:p-9"
            >
              <div>
                <div className="mb-6 text-[#1F4532] dark:text-[#52B788]">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2.5 text-[21px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
                  Speak with our team
                </h3>
                <p className="text-[14.5px] leading-[1.64] text-neutral-600 dark:text-white">
                  Find the right contact for your question.
                </p>
              </div>
              <span className="mt-8 text-[14px] font-semibold text-[#1F4532] dark:text-[#52B788] group-hover:underline">
                Visit support
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function FaqsPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-white dark:bg-neutral-950" />}
    >
      <FaqsContent />
    </Suspense>
  );
}