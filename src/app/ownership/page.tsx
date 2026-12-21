"use client";
import ConsentCheckboxes from "@/components/shell/ConsentCheckboxes";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

type SectionId = "charging" | "range" | "warranty" | "faqs";
type DistanceKey = "short" | "medium" | "long";

interface OwnershipFaq {
  id: string;
  question: string;
  answer: string;
  faqQuery: string;
  faqLabel: string;
}

const OWNERSHIP_FAQS: OwnershipFaq[] = [
  {
    id: "published-range",
    question: "Will I always achieve the published range?",
    answer:
      "Published IDC range is measured under test conditions. Your actual range can change with the battery’s age, road conditions, load and riding style. Check the range specification for your exact model and variant.",
    faqQuery: "range",
    faqLabel: "See more range answers",
  },
  {
    id: "home-charging",
    question: "How do I charge my Ozotec EV at home?",
    answer:
      "Use the charger supplied or approved for your vehicle and a properly earthed power supply. Ozotec’s guidance for Flio and Bheem specifies a standard 220 V, 15 A, three-pin earthed socket. Check your model’s owner manual and have the charging supply checked by a qualified electrician.",
    faqQuery: "charging",
    faqLabel: "See more charging answers",
  },
  {
    id: "battery-longer",
    question: "How can I help my battery last longer?",
    answer:
      "Follow the charging and servicing instructions in your owner manual. Use a suitable, properly earthed power supply, avoid overloading, and keep up with scheduled inspections.",
    faqQuery: "battery",
    faqLabel: "See more battery care answers",
  },
  {
    id: "service-frequency",
    question: "How often should I service my vehicle?",
    answer:
      "Ozotec’s general FAQ recommends service every three months or 3,000 km, whichever comes first. The schedule can vary by model, so follow the service schedule in your owner manual.",
    faqQuery: "service",
    faqLabel: "See more service answers",
  },
  {
    id: "battery-very-low",
    question: "What should I do when the battery is very low?",
    answer:
      "Recharge as soon as possible. Avoid continuing to ride after the charge display reaches zero, and do not leave the vehicle stored with a depleted battery.",
    faqQuery: "battery",
    faqLabel: "See more battery care answers",
  },
  {
    id: "warranty-power-supply",
    question: "Are faults caused by the power supply covered by warranty?",
    answer:
      "Ozotec’s FAQ states that the warranty covers manufacturing defects and excludes damage caused by line faults or unsuitable charging supplies. Review the warranty document supplied with your vehicle for the applicable terms and exclusions.",
    faqQuery: "warranty",
    faqLabel: "See more warranty answers",
  },
];

const DISTANCE_GUIDANCE: Record<
  DistanceKey,
  { label: string; headline: string; tip: string }
> = {
  short: {
    label: "Under 30 km/day",
    headline: "Relaxed charging routine",
    tip: "Most city commuters with shorter routes can easily top up every couple of days using a standard home 15 A earthed socket—keeping a comfortable buffer for errands.",
  },
  medium: {
    label: "30–60 km/day",
    headline: "Overnight plug-in habit",
    tip: "Plugging in overnight keeps you ready for the next morning with room to spare for traffic, hills, or a pillion rider. Confirm your exact model’s real-world margin on a test ride.",
  },
  long: {
    label: "60+ km/day",
    headline: "Plan around your route",
    tip: "Compare higher-capacity battery configurations and check whether you have charging access at both ends of your daily trip. Speak with our team to match the right setup to your load.",
  },
};

const JUMP_ITEMS: { id: SectionId; label: string; icon: React.ReactNode }[] = [
  {
    id: "charging",
    label: "Charging",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 10V3L4 14h7v7l9-11h-7z"
        />
      </svg>
    ),
  },
  {
    id: "range",
    label: "Range",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    id: "warranty",
    label: "Battery & warranty",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    id: "faqs",
    label: "FAQs",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
];

export default function OwnershipPage() {
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [supportStep, setSupportStep] = useState<1 | 2 | 3>(1);
  const [supportSubmitted, setSupportSubmitted] = useState(false);
  const [supportForm, setSupportForm] = useState({
    vehicle: "Help me choose",
    pinCode: "",
    message: "",
    agreeContact: false,
    agreeOffers: false,
    fullName: "",
    phone: "",
    email: "",
  });

  const openSupportModal = () => {
    setSupportStep(1);
    setSupportSubmitted(false);
    setIsSupportOpen(true);
  };

  const closeSupportModal = () => {
    setIsSupportOpen(false);
  };

  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    vehicle: "Help me choose",
    pinCode: "",
    preferredDate: "",
    fullName: "",
    phone: "",
    agreeContact: false,
    agreeOffers: false,
    email: "",
  });

  const openTestRideModal = () => {
    setStep(1);
    setSubmitted(false);
    setIsTestRideOpen(true);
  };

  const closeTestRideModal = () => {
    setIsTestRideOpen(false);
  };

  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<SectionId>("charging");
  const [selectedDistance, setSelectedDistance] =
    useState<DistanceKey>("short");
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Track which section is in view to highlight the active jump pill
  useEffect(() => {
    const sectionIds: SectionId[] = ["charging", "range", "warranty", "faqs"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText("+91 99437 55556");
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      // Fallback silently if clipboard access is blocked
    }
  };

  const activeDistance = DISTANCE_GUIDANCE[selectedDistance];

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-white dark:bg-neutral-950 text-neutral-600 dark:text-white antialiased transition-colors duration-200`}
    >
      {/* 1. Tinted Hero Band (matches Support & FAQ pages) */}
      <section className="w-full border-b border-[#E5E9DF] dark:border-white/25 bg-[#F1F3EC] dark:bg-black pt-16 pb-14 sm:pt-20 sm:pb-16 transition-colors duration-200">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[740px]">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1F4532] dark:text-[#52B788]">
              Make electric feel familiar
            </p>

            <h1 className="mb-6 text-[46px] leading-[1.05] tracking-[-0.03em] sm:text-[60px] lg:text-[68px]">
              <span className="block font-semibold text-neutral-950 dark:text-white">
                Know more.
              </span>
              <span className="block font-medium tracking-[-0.025em] text-[#1F4532] dark:text-[#52B788]">
                Ride with confidence.
              </span>
            </h1>

            <p className="max-w-[560px] text-[16px] leading-[1.68] text-neutral-600 dark:text-white sm:text-[17.5px]">
              Practical answers about charging, range, batteries and everything
              that comes after your first ride.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Active Jump Bar */}
      <div className="sticky top-0 z-30 border-b border-[#E8ECE4] dark:border-white/25 bg-white/95 dark:bg-neutral-950/95 backdrop-blur-md transition-colors duration-200">
        <div className="mx-auto flex w-full max-w-[1440px] items-center gap-2.5 overflow-x-auto px-4 py-3.5 sm:px-6 lg:px-8">
          {JUMP_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4.5 py-2 text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? "border-[#1F4532] dark:border-[#52B788] bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black shadow-xs"
                    : "border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-black text-neutral-950 dark:text-white hover:border-[#1F4532] dark:hover:border-[#52B788] hover:bg-[#F7F9F5] dark:hover:bg-white/10"
                }`}
              >
                <span
                  className={
                    isActive
                      ? "text-[#B8D0BC] dark:text-black"
                      : "text-[#1F4532] dark:text-[#52B788]"
                  }
                >
                  {item.icon}
                </span>
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Charging That Fits Your Life */}
      <section
        id="charging"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Graphic Card */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[330px] flex-col justify-end overflow-hidden rounded-[28px] border border-[#D4DFCA] dark:border-2 dark:border-white/30 bg-gradient-to-br from-[#E9EFE1] to-[#DCE6D0] dark:from-black dark:to-black p-8 shadow-[0_14px_40px_rgba(33,67,45,0.06)] sm:min-h-[430px] sm:p-12">
              {/* Top-Right Diagonal Plug & Z-Bolt Illustration */}
              <svg
                className="absolute top-6 right-6 h-16 w-16 text-[#1F4532] dark:text-[#52B788] sm:top-9 sm:right-9 sm:h-24 sm:w-24"
                viewBox="0 0 96 96"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M35 45L45 35" />
                <path d="M45 55L55 45" />
                <path d="M30 40L50 60L42 68C36.477 73.523 27.523 73.523 22 68C16.477 62.477 16.477 53.523 22 48L30 40Z" />
                <path d="M22 68L12 78" />
                <path d="M74 14L61 29H79L66 44" />
              </svg>

              {/* Decorative Bottom-Right Arc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-20 h-56 w-56 rounded-full border-[16px] border-[#C1D1B2]/75 dark:border-[#52B788]/20 sm:-right-20 sm:-bottom-24 sm:h-80 sm:w-80 sm:border-[22px]"
              />

              <div className="relative z-10">
                <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                  YOUR ROUTINE, ELECTRIFIED
                </span>
                <h2 className="text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[40px]">
                  Come home.
                  <br />
                  Plug in.
                  <br />
                  Plan tomorrow.
                </h2>
              </div>
            </div>
          </div>

          {/* Right Checklist Copy */}
          <div className="lg:col-span-6">
            <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              CHARGING THAT FITS YOUR LIFE
            </span>

            <h2 className="mb-5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[44px]">
              A new habit.
              <br />A familiar feeling.
            </h2>

            <p className="mb-7 max-w-[490px] text-[15.5px] leading-[1.68] text-neutral-600 dark:text-white">
              Think about where you park, how far you travel and when you can
              plug in. Your charging setup should fit your routine.
            </p>

            <ul className="mb-9 space-y-4 text-[14.5px] text-neutral-800 dark:text-white">
              {[
                "Confirm your battery and approved charger.",
                "Check the outlet and electrical requirements.",
                "Ask about charging time for your configuration.",
                "Follow the vehicle's charging and care instructions.",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => {
                setSupportStep(1);
                setIsSupportOpen(true);
              }}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[#1F4532] dark:border-[#52B788] bg-white dark:bg-black px-6 py-3 text-[14px] font-medium text-[#1F4532] dark:text-[#52B788] transition hover:bg-[#1F4532] hover:text-white dark:hover:bg-[#52B788] dark:hover:text-black"
            >
              Ask a charging question
            </button>
          </div>
        </div>

        {/* 3-Step First Charge Strip */}
        <div className="mt-14 grid grid-cols-1 gap-4 rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-[#F8FAF7] dark:bg-black p-6 sm:grid-cols-3 sm:gap-6 sm:p-8 transition-colors duration-200">
          {[
            {
              step: "01",
              title: "Park in a dry spot",
              desc: "Keep your charger, connectors and socket protected from rain and moisture.",
            },
            {
              step: "02",
              title: "Use a 15 A earthed socket",
              desc: "Plug your approved charger into a stable, properly earthed power supply.",
            },
            {
              step: "03",
              title: "Unplug when full",
              desc: "Once charging is complete, switch off and disconnect the charger before riding.",
            },
          ].map((item, idx) => (
            <div
              key={item.step}
              className={`flex flex-col ${
                idx !== 0
                  ? "border-t border-[#E2E8DF] dark:border-white/25 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6"
                  : ""
              }`}
            >
              <span className="mb-2 text-[11.5px] font-bold tracking-[0.14em] text-[#1F4532] dark:text-[#52B788]">
                STEP {item.step}
              </span>
              <h3 className="mb-1 text-[16px] font-semibold text-neutral-950 dark:text-white">
                {item.title}
              </h3>
              <p className="text-[13.5px] leading-[1.6] text-neutral-600 dark:text-white">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Make Range Relevant + Interactive Distance Check */}
      <section
        id="range"
        className="w-full scroll-mt-24 border-y border-[#E4EAE0] dark:border-white/25 bg-[#F1F3EC] dark:bg-black py-18 sm:py-22 transition-colors duration-200"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-[680px]">
            <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              MAKE RANGE RELEVANT
            </span>
            <h2 className="mb-3 text-[34px] font-semibold tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[44px]">
              Start with your everyday distance.
            </h2>
            <p className="text-[15.5px] leading-[1.6] text-neutral-600 dark:text-white">
              A published range figure is a reference. Your route is what
              matters.
            </p>
          </div>

          <div className="mb-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Card 1 */}
            <div className="rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-8 shadow-[0_6px_24px_rgba(29,40,35,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-[0_12px_30px_rgba(29,40,35,0.05)]">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#EDF2EA] dark:bg-black dark:border dark:border-white/25 text-[#1F4532] dark:text-[#52B788]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-neutral-950 dark:text-white">
                Know the test figure
              </h3>
              <p className="text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                IDC range comes from a standardized cycle. It helps you
                understand a stated configuration, but everyday results will
                vary.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-8 shadow-[0_6px_24px_rgba(29,40,35,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-[0_12px_30px_rgba(29,40,35,0.05)]">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#EDF2EA] dark:bg-black dark:border dark:border-white/25 text-[#1F4532] dark:text-[#52B788]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-neutral-950 dark:text-white">
                Consider your conditions
              </h3>
              <p className="text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Speed, hills, load, weather and battery condition influence how
                far you can ride on a charge.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-[24px] border border-[#E2E8DF] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-8 shadow-[0_6px_24px_rgba(29,40,35,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532]/50 dark:hover:border-[#52B788] hover:shadow-[0_12px_30px_rgba(29,40,35,0.05)]">
              <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-[#EDF2EA] dark:bg-black dark:border dark:border-white/25 text-[#1F4532] dark:text-[#52B788]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2.5 text-[18px] font-semibold text-neutral-950 dark:text-white">
                Leave room in your routine
              </h3>
              <p className="text-[14px] leading-[1.68] text-neutral-600 dark:text-white">
                Discuss your regular route and charging access. Choose with a
                practical margin and take a test ride before deciding.
              </p>
            </div>
          </div>

          {/* Interactive Everyday Distance Quick Check */}
          <div className="mb-10 rounded-[24px] border border-[#DCE2D8] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="mb-1.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                  QUICK ROUTINE CHECK
                </span>
                <h3 className="text-[19px] font-semibold text-neutral-950 dark:text-white">
                  How far do you ride on a typical day?
                </h3>
              </div>

              <div className="inline-flex flex-wrap gap-2 rounded-full border border-transparent dark:border-white/25 bg-[#F1F3EC] dark:bg-black p-1.5">
                {(Object.keys(DISTANCE_GUIDANCE) as DistanceKey[]).map(
                  (key) => {
                    const active = selectedDistance === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedDistance(key)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-200 ${
                          active
                            ? "bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black shadow-xs"
                            : "text-neutral-600 dark:text-white hover:text-neutral-950 dark:hover:text-[#52B788]"
                        }`}
                      >
                        {DISTANCE_GUIDANCE[key].label}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-[#ECEFEA] dark:border-white/25 pt-5">
              <p className="mb-1 text-[14.5px] font-semibold text-neutral-950 dark:text-white">
                {activeDistance.headline}
              </p>
              <p className="max-w-[760px] text-[14px] leading-[1.65] text-neutral-600 dark:text-white">
                {activeDistance.tip}
              </p>
            </div>
          </div>

          <Link
            href="/vehicles"
            className="inline-flex items-center justify-center rounded-full border border-[#D4DDD0] dark:border-2 dark:border-white/30 bg-white dark:bg-neutral-950 px-7 py-3.5 text-[13.5px] font-semibold text-neutral-950 dark:text-white shadow-[0_2px_6px_rgba(29,40,35,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
          >
            Compare battery configurations
          </Link>
        </div>
      </section>

      {/* 4. Your Battery. Your Written Cover (Warranty Anchor #warranty) */}
      <section
        id="warranty"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 py-16 sm:px-6 sm:py-22 lg:px-8"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Checklist Column */}
          <div className="lg:col-span-6">
            <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              CONFIDENCE IN THE DETAILS
            </span>

            <h2 className="mb-5 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[44px]">
              Your battery.
              <br />
              Your written cover.
            </h2>

            <p className="mb-7 max-w-[490px] text-[15.5px] leading-[1.68] text-neutral-600 dark:text-white">
              Battery options and warranty terms vary. Get clarity on the exact
              vehicle you&apos;re buying, so you know where you stand from the
              first day.
            </p>

            <ul className="mb-9 space-y-4 text-[14.5px] text-neutral-800 dark:text-white">
              {[
                "Battery chemistry, capacity and configuration.",
                "Warranty duration and any usage limits.",
                "Service requirements, exclusions and claim process.",
                "Local support and replacement arrangements.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={openSupportModal}
              className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3 text-[13px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
            >
              Talk to our team
            </button>
          </div>

          {/* Right Dark Forest Green Card */}
          <div className="lg:col-span-6">
            <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-gradient-to-br from-[#234A31] to-[#1A3524] dark:from-black dark:to-black p-9 text-white shadow-[0_18px_42px_rgba(26,53,36,0.2)] sm:min-h-[420px] sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/[0.04] blur-2xl"
              />

              <div className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-white/10 dark:bg-neutral-950 dark:border dark:border-white/25 text-[#52B788]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>

              <div className="relative z-10">
                <span className="mb-3 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#52B788]">
                  BEFORE YOU BRING IT HOME
                </span>

                <h3 className="mb-4 text-[30px] font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-[36px]">
                  Ask the questions.
                  <br />
                  Keep the answers.
                </h3>

                <p className="mb-7 max-w-[430px] text-[14.5px] leading-[1.68] text-white/85 dark:text-white">
                  Request the applicable warranty document, invoice, vehicle
                  manual and service schedule for your selected model.
                </p>

                <div className="flex flex-wrap items-center gap-6 border-t border-white/15 dark:border-white/25 pt-5 text-[13px] font-medium text-white">
                  <span className="inline-flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-[#52B788]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Clear configuration
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <svg
                      className="h-4 w-4 text-[#52B788]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Written terms
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Two-Column Sustainability Strip */}
        <div className="mt-16 grid grid-cols-1 items-center gap-5 rounded-[24px] border border-[#DFE6DB] dark:border-2 dark:border-white/30 bg-[#F5F7F2] dark:bg-black px-7 py-6 sm:px-9 md:grid-cols-12 transition-colors duration-200">
          <div className="flex items-center gap-4 md:col-span-5">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white dark:bg-neutral-950 dark:border dark:border-white/25 text-[#1F4532] dark:text-[#52B788] shadow-[0_2px_8px_rgba(29,40,35,0.04)]">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
            </div>
            <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-neutral-950 dark:text-white">
              A thoughtful step forward.
            </h3>
          </div>

          <p className="text-[14px] leading-[1.68] text-neutral-600 dark:text-white md:col-span-7 md:border-l md:border-[#DCE2D8] dark:md:border-white/25 md:pl-7">
            Electric vehicles have no tailpipe exhaust while riding. Their wider
            environmental impact depends on manufacturing, electricity supply,
            use and end-of-life treatment. We believe progress should come with
            clear, measurable information.
          </p>
        </div>
      </section>

      {/* 5. Ask Away — Good Questions. Clearer Decisions. */}
      <section
        id="faqs"
        className="mx-auto w-full max-w-[1440px] scroll-mt-24 px-4 pt-4 pb-18 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
              ASK AWAY
            </span>

            <h2 className="mb-4 text-[34px] font-semibold leading-[1.12] tracking-[-0.025em] text-neutral-950 dark:text-white sm:text-[44px]">
              Good questions.
              <br />
              Clearer decisions.
            </h2>

            <p className="mb-7 text-[15px] leading-[1.6] text-neutral-600 dark:text-white">
              Have something else on your mind?
            </p>

            {/* Phone Call + One-Click Copy */}
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DCE2D8] dark:border-2 dark:border-white/30 bg-[#F8FAF7] dark:bg-black p-1.5 pl-4">
              <a
                href="tel:+919943755556"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-neutral-950 dark:text-white transition hover:text-[#1F4532] dark:hover:text-[#52B788]"
              >
                <svg
                  className="h-4 w-4 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.9}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                +91 99437 55556
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="cursor-pointer rounded-full bg-white dark:bg-neutral-950 border border-transparent dark:border-white/25 px-3.5 py-1.5 text-[12px] font-semibold text-[#1F4532] dark:text-[#52B788] shadow-2xs transition hover:bg-[#EDF2EA] dark:hover:bg-white/10"
                aria-label="Copy phone number"
              >
                {copiedPhone ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E4E9E0] dark:divide-white/20 border-t border-b border-[#E4E9E0] dark:border-white/20">
              {OWNERSHIP_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                    >
                      <span className="text-[15.5px] font-medium text-neutral-950 dark:text-white transition-colors group-hover:text-[#1F4532] dark:group-hover:text-[#52B788] sm:text-[16.5px]">
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ease-out ${
                          isOpen
                            ? "scale-105 border-[#1F4532] dark:border-[#52B788] bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black shadow-xs"
                            : "border-[#DCE2D8] dark:border-white/30 bg-transparent text-[#1F4532] dark:text-[#52B788] group-hover:border-[#1F4532] dark:group-hover:border-[#52B788] group-hover:bg-[#F1F3EC] dark:group-hover:bg-white/10"
                        }`}
                      >
                        <svg
                          className={`h-4 w-4 transition-transform duration-300 ease-out ${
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

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] pb-5 opacity-100"
                          : "grid-rows-[0fr] pb-0 opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="mb-3 pr-10 text-[14.5px] leading-[1.7] text-neutral-600 dark:text-white">
                          {faq.answer}
                        </p>
                        <Link
                          href={`/faqs?q=${faq.faqQuery}`}
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#1F4532] dark:text-[#52B788] underline decoration-[#1F4532]/40 dark:decoration-[#52B788]/50 underline-offset-4 transition hover:opacity-80"
                        >
                          {faq.faqLabel} →
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Links Row */}
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/faqs"
                className="inline-flex items-center justify-center rounded-full border border-[#DCE2D8] dark:border-2 dark:border-white/30 bg-white dark:bg-black px-7 py-3.5 text-[13.5px] font-semibold text-neutral-950 dark:text-white shadow-[0_2px_6px_rgba(29,40,35,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1F4532] dark:hover:border-[#52B788] dark:hover:text-[#52B788]"
              >
                Browse all FAQs
              </Link>

              <Link
                href="/support"
                className="text-[13.5px] font-semibold text-neutral-950 dark:text-white underline decoration-[#B6C2B2] dark:decoration-white/40 underline-offset-4 transition hover:text-[#1F4532] dark:hover:text-[#52B788] hover:decoration-[#1F4532] dark:hover:decoration-[#52B788]"
              >
                Visit support centre
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Dark Forest Green Test Ride CTA Banner */}
      <section className="mx-auto w-full max-w-[1440px] px-4 pb-22 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-gradient-to-br from-[#234A31] to-[#1A3524] dark:from-black dark:to-black px-8 py-14 shadow-[0_20px_50px_rgba(26,53,36,0.22)] sm:px-14 sm:py-16">
          {/* Decorative Concentric Rings & Lightning Bolt Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-12 h-[460px] w-[460px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-28 h-[320px] w-[320px] -translate-y-1/2 rounded-full border border-white/10"
          />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-16 h-56 w-56 -translate-y-1/2 text-white/[0.06]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7">
              <span className="mb-3.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#52B788]">
                LESS WONDERING. MORE WANDERING.
              </span>

              <h2 className="mb-4 text-[36px] font-semibold leading-[1.1] tracking-[-0.025em] text-white sm:text-[46px]">
                Your next chapter
                <br />
                starts with a test ride.
              </h2>

              <p className="mb-9 text-[15.5px] text-white/85 dark:text-white">
                Meet your Ozotec. Take it for a spin. Make it your own.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={openTestRideModal}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#F5F7F2] px-7 py-3.5 text-[13px] font-semibold text-[#173628] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white dark:hover:bg-[#52B788] dark:hover:text-black"
                >
                  Book a test ride
                </button>

                <Link
                  href="/findozo"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-[13.5px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#52B788] hover:text-[#52B788]"
                >
                  <svg
                    className="h-4 w-4 text-[#52B788]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.9}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  Find Ozotec
                </Link>
              </div>
            </div>

            {/* Right Scooter Image Slot */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <img
                src="/images/ozotec-scooter-white.png"
                alt="Ozotec electric two-wheeler"
                className="relative z-10 h-auto max-h-[310px] w-auto object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.32)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Centered Book a Test Ride Modal */}
      {isTestRideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ownership-test-ride-title"
          onClick={closeTestRideModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-white dark:bg-black shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top-Right Close Button */}
            <button
              type="button"
              onClick={closeTestRideModal}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F4F6F1] dark:bg-neutral-950 border border-transparent dark:border-white/25 text-neutral-950 dark:text-white transition hover:bg-[#E7ECE2] dark:hover:bg-white/10"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
              {/* Eyebrow & Heading */}
              <span className="mb-2 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                EXPLORE THE EXPERIENCE
              </span>
              <h2
                id="ownership-test-ride-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[28px]"
              >
                Book a test ride
              </h2>
              <p className="mb-5 text-[14px] text-neutral-600 dark:text-white">
                Tell us a little about your plans. We&apos;ll help you find your fit.
              </p>

              {/* Test Mode Banner */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] dark:border-white/25 bg-[#F3F7EC] dark:bg-neutral-950 px-4 py-3.5 text-[13.5px] leading-[1.5] text-neutral-700 dark:text-white">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5 8a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-8V3" />
                </svg>
                <span>
                  Test mode. This form won&apos;t send your details or create a real booking.
                </span>
              </div>

              {/* 3-Step Indicator */}
              <div className="mb-7 flex items-center justify-between gap-2">
                {[
                  { id: 1 as const, label: "Your plans" },
                  { id: 2 as const, label: "Your details" },
                  { id: 3 as const, label: "Review" },
                ].map((s) => {
                  const isActive = step === s.id;
                  const isDone = step > s.id;
                  return (
                    <div key={s.id} className="flex items-center gap-2">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                          isActive || isDone
                            ? "bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black"
                            : "border border-[#D5DDD1] dark:border-white/30 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-600 dark:text-white"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive
                            ? "text-[#1F4532] dark:text-[#52B788]"
                            : "text-neutral-500 dark:text-white/75"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Confirmation Screen */}
              {submitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#EDF2EA] dark:bg-neutral-950 dark:border dark:border-[#52B788]/50 text-[#1F4532] dark:text-[#52B788]">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-[22px] font-semibold text-neutral-950 dark:text-white">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-neutral-600 dark:text-white">
                    No personal details were saved or sent because this form is in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeTestRideModal}
                    className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (step < 3) {
                      setStep((prev) => (prev + 1) as 1 | 2 | 3);
                    } else {
                      setSubmitted(true);
                    }
                  }}
                  className="flex flex-1 flex-col"
                >
                  {/* Step 1: Your plans */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="ownership-tr-vehicle"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="ownership-tr-vehicle"
                            value={form.vehicle}
                            onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                            className="w-full appearance-none rounded-2xl border border-[#4B634E] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 pr-10 text-[15px] text-neutral-950 dark:text-white outline-none ring-1 ring-[#4B634E]/20 dark:ring-0 transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                          >
                            <option value="Help me choose">Help me choose</option>
                            <option value="Flio">Flio</option>
                            <option value="Flio Pro">Flio Pro</option>
                            <option value="Bheem">Bheem</option>
                            <option value="Bheem Lite">Bheem Lite</option>
                          </select>
                          <svg
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500 dark:text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-tr-pin"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Your PIN code *
                        </label>
                        <input
                          id="ownership-tr-pin"
                          type="text"
                          required
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={form.pinCode}
                          onChange={(e) =>
                            setForm({ ...form, pinCode: e.target.value.replace(/\D/g, "") })
                          }
                          placeholder="e.g. 641659"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-tr-date"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Preferred date{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">optional</span>
                        </label>
                        <input
                          id="ownership-tr-date"
                          type="date"
                          value={form.preferredDate}
                          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                          Your preferred date is a request, subject to availability.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Your details */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="ownership-tr-name"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Full name *
                        </label>
                        <input
                          id="ownership-tr-name"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-tr-phone"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Phone number *
                        </label>
                        <input
                          id="ownership-tr-phone"
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-tr-email"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Email address{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">optional</span>
                        </label>
                        <input
                          id="ownership-tr-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>
                      <ConsentCheckboxes
                        agreeContact={form.agreeContact}
                        agreeOffers={form.agreeOffers}
                        onChange={(field, value) =>
                          setForm((prev) => ({ ...prev, [field]: value }))
                        }
                      />
                    </div>
                  )}

                  {/* Step 3: Review */}
                  {step === 3 && (
                    <div className="space-y-4 rounded-2xl border border-[#E4E9E0] dark:border-white/25 bg-[#F8FAF7] dark:bg-neutral-950 p-5 text-[14px]">
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">Vehicle</span>
                        <span className="font-medium text-neutral-950 dark:text-white">{form.vehicle}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">PIN code</span>
                        <span className="font-medium text-neutral-950 dark:text-white">{form.pinCode || "—"}</span>
                      </div>
                      {form.preferredDate && (
                        <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                          <span className="text-neutral-600 dark:text-white/80">Preferred date</span>
                          <span className="font-medium text-neutral-950 dark:text-white">{form.preferredDate}</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">Name</span>
                        <span className="font-medium text-neutral-950 dark:text-white">{form.fullName || "—"}</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-neutral-600 dark:text-white/80">Phone</span>
                        <span className="font-medium text-neutral-950 dark:text-white">{form.phone || "—"}</span>
                      </div>
                    </div>
                  )}

                  {/* Bottom Actions */}
                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-3">
                      {step > 1 && (
                        <button
                          type="button"
                          onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                          className="cursor-pointer rounded-full border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-6 py-3.5 text-[14px] font-semibold text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788] hover:bg-[#F7F9F5] dark:hover:bg-white/10"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14.5px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                      >
                        {step === 3 ? "Submit preview" : "Continue"}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-[12px] text-neutral-600 dark:text-white/80">
                      Preview only · No personal details are saved
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Talk to our support team Popup */}
      {isSupportOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[3px] sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
          onClick={closeSupportModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-[490px] flex-col overflow-y-auto rounded-[28px] border border-transparent dark:border-2 dark:border-white/30 bg-white dark:bg-black shadow-[0_24px_60px_rgba(29,40,35,0.22)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeSupportModal}
              aria-label="Close modal"
              className="absolute top-6 right-6 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#F4F6F1] dark:bg-neutral-950 border border-transparent dark:border-white/25 text-neutral-950 dark:text-white transition hover:bg-[#E7ECE2] dark:hover:bg-white/10"
            >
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <div className="flex flex-1 flex-col px-7 pt-8 pb-8 sm:px-9">
              {/* Header */}
              <span className="mb-2 block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1F4532] dark:text-[#52B788]">
                EXPLORE THE EXPERIENCE
              </span>
              <h2
                id="support-modal-title"
                className="mb-1.5 pr-10 text-[26px] font-semibold leading-[1.18] tracking-[-0.02em] text-neutral-950 dark:text-white sm:text-[28px]"
              >
                Talk to our support team
              </h2>
              <p className="mb-5 text-[14px] text-neutral-600 dark:text-white">
                Tell us a little about your plans. We&apos;ll help you find your fit.
              </p>

              {/* Test Mode Banner */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-[#E4EADF] dark:border-white/25 bg-[#F3F7EC] dark:bg-neutral-950 px-4 py-3.5 text-[13.5px] leading-[1.5] text-neutral-700 dark:text-white">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1F4532] dark:text-[#52B788]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v6l-5 8a2 2 0 001.7 3h10.6a2 2 0 001.7-3l-5-8V3" />
                </svg>
                <span>
                  Test mode. This form won&apos;t send your details or create a real booking.
                </span>
              </div>

              {/* 3-Step Indicator */}
              <div className="mb-7 flex items-center justify-between gap-2">
                {[
                  { id: 1 as const, label: "Your plans" },
                  { id: 2 as const, label: "Your details" },
                  { id: 3 as const, label: "Review" },
                ].map((s) => {
                  const isActive = supportStep === s.id;
                  const isDone = supportStep > s.id;
                  return (
                    <div key={s.id} className="flex items-center gap-2">
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full text-[12px] font-semibold transition ${
                          isActive || isDone
                            ? "bg-[#1F4532] dark:bg-[#52B788] text-white dark:text-black"
                            : "border border-[#D5DDD1] dark:border-white/30 bg-[#F4F6F1] dark:bg-neutral-950 text-neutral-600 dark:text-white"
                        }`}
                      >
                        {s.id}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isActive
                            ? "text-[#1F4532] dark:text-[#52B788]"
                            : "text-neutral-500 dark:text-white/75"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Submitted State */}
              {supportSubmitted ? (
                <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-[#EDF2EA] dark:bg-neutral-950 dark:border dark:border-[#52B788]/50 text-[#1F4532] dark:text-[#52B788]">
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
                  <h3 className="mb-2 text-[22px] font-semibold text-neutral-950 dark:text-white">
                    Preview complete
                  </h3>
                  <p className="mb-8 max-w-[320px] text-[14px] leading-[1.6] text-neutral-600 dark:text-white">
                    No personal details were saved or sent because this form is in test mode.
                  </p>
                  <button
                    type="button"
                    onClick={closeSupportModal}
                    className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (supportStep < 3) {
                      setSupportStep((prev) => (prev + 1) as 1 | 2 | 3);
                    } else {
                      setSupportSubmitted(true);
                    }
                  }}
                  className="flex flex-1 flex-col"
                >
                  {/* Step 1: Your plans */}
                  {supportStep === 1 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="ownership-support-vehicle"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Which Ozotec feels like you?
                        </label>
                        <div className="relative">
                          <select
                            id="ownership-support-vehicle"
                            value={supportForm.vehicle}
                            onChange={(e) =>
                              setSupportForm({ ...supportForm, vehicle: e.target.value })
                            }
                            className="w-full appearance-none rounded-2xl border border-[#4B634E] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 pr-10 text-[15px] text-neutral-950 dark:text-white outline-none ring-1 ring-[#4B634E]/20 dark:ring-0 transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                          >
                            <option value="Help me choose">Help me choose</option>
                            <option value="Flio">Flio</option>
                            <option value="Flio Neo">Flio Neo</option>
                            <option value="Flio Max">Flio Max</option>
                            <option value="Flio Pro">Flio Pro</option>
                            <option value="Bheem">Bheem</option>
                            <option value="Bheem Lite">Bheem Lite</option>
                          </select>
                          <svg
                            className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-neutral-500 dark:text-white"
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

                      <div>
                        <label
                          htmlFor="ownership-support-pin"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Your PIN code *
                        </label>
                        <input
                          id="ownership-support-pin"
                          type="text"
                          required
                          inputMode="numeric"
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={supportForm.pinCode}
                          onChange={(e) =>
                            setSupportForm({
                              ...supportForm,
                              pinCode: e.target.value.replace(/\D/g, ""),
                            })
                          }
                          placeholder="e.g. 641659"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                        <p className="mt-2 text-[12.5px] text-neutral-600 dark:text-white/80">
                          Helps us connect you with the right team.
                        </p>
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-support-message"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          How can we help?{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">optional</span>
                        </label>
                        <textarea
                          id="ownership-support-message"
                          rows={4}
                          value={supportForm.message}
                          onChange={(e) =>
                            setSupportForm({ ...supportForm, message: e.target.value })
                          }
                          placeholder="Tell us what you need help with."
                          className="w-full resize-y rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Your details */}
                  {supportStep === 2 && (
                    <div className="space-y-5">
                      <div>
                        <label
                          htmlFor="ownership-support-name"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Full name *
                        </label>
                        <input
                          id="ownership-support-name"
                          type="text"
                          required
                          value={supportForm.fullName}
                          onChange={(e) =>
                            setSupportForm({ ...supportForm, fullName: e.target.value })
                          }
                          placeholder="Enter your name"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-support-phone"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Phone number *
                        </label>
                        <input
                          id="ownership-support-phone"
                          type="tel"
                          required
                          value={supportForm.phone}
                          onChange={(e) =>
                            setSupportForm({ ...supportForm, phone: e.target.value })
                          }
                          placeholder="+91 98765 43210"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ownership-support-email"
                          className="mb-2 block text-[14px] font-medium text-neutral-950 dark:text-white"
                        >
                          Email address{" "}
                          <span className="font-normal text-neutral-500 dark:text-white/70">optional</span>
                        </label>
                        <input
                          id="ownership-support-email"
                          type="email"
                          value={supportForm.email}
                          onChange={(e) =>
                            setSupportForm({ ...supportForm, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="w-full rounded-2xl border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-4 py-3.5 text-[15px] text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-white/50 outline-none transition focus:border-[#1F4532] dark:focus:border-[#52B788]"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 3: Review */}
                  {supportStep === 3 && (
                    <div className="space-y-4 rounded-2xl border border-[#E4E9E0] dark:border-white/25 bg-[#F8FAF7] dark:bg-neutral-950 p-5 text-[14px]">
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">Vehicle</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {supportForm.vehicle}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">PIN code</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {supportForm.pinCode || "—"}
                        </span>
                      </div>
                      {supportForm.message && (
                        <div className="border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                          <span className="mb-1 block text-neutral-600 dark:text-white/80">Message</span>
                          <span className="font-medium text-neutral-950 dark:text-white">
                            {supportForm.message}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 border-b border-[#E4E9E0] dark:border-white/20 pb-3">
                        <span className="text-neutral-600 dark:text-white/80">Name</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {supportForm.fullName || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-neutral-600 dark:text-white/80">Phone</span>
                        <span className="font-medium text-neutral-950 dark:text-white">
                          {supportForm.phone || "—"}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-auto pt-8">
                    <div className="flex items-center gap-3">
                      {supportStep > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setSupportStep((prev) => (prev - 1) as 1 | 2 | 3)
                          }
                          className="cursor-pointer rounded-full border border-[#DCE2D8] dark:border-white/30 bg-white dark:bg-neutral-950 px-6 py-3.5 text-[14px] font-semibold text-neutral-950 dark:text-white transition hover:border-[#1F4532] dark:hover:border-[#52B788] hover:bg-[#F7F9F5] dark:hover:bg-white/10"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        className="w-full cursor-pointer rounded-full bg-[#1F4532] dark:bg-[#52B788] px-6 py-3.5 text-[14.5px] font-semibold text-white dark:text-black transition hover:bg-[#173627] dark:hover:bg-[#40916C]"
                      >
                        {supportStep === 3 ? "Submit preview" : "Continue"}
                      </button>
                    </div>
                    <p className="mt-4 text-center text-[12px] text-neutral-600 dark:text-white/80">
                      Preview only · No personal details are saved
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}