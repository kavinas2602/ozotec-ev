"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BatteryCharging,
  Check,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Wrench,
  BookOpen,
} from "lucide-react";
import SupportFeedbackForm from "@/components/shared/SupportFeedbackForm";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SplitText from "@/components/reactbits/SplitText";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "home-charging",
    question: "How do I charge my Ozotec EV at home?",
    answer:
      "Use the charger supplied or approved for your vehicle and a properly earthed power supply. Ozotec’s guidance for Flio and Bheem specifies a standard 220 V, 15 A, three-pin earthed socket. Check your model’s owner manual and have the charging supply checked by a qualified electrician.",
  },
  {
    id: "battery-longevity",
    question: "How can I help my battery last longer?",
    answer:
      "Follow the charging and servicing instructions in your owner manual. Use a suitable, properly earthed power supply, avoid overloading, and keep up with scheduled inspections.",
  },
  {
    id: "service-interval",
    question: "How often should I service my vehicle?",
    answer:
      "Ozotec’s general FAQ recommends service every three months or 3,000 km, whichever comes first. The schedule can vary by model, so follow the service schedule in your owner manual.",
  },
];

const TOPIC_CARDS = [
  {
    href: "/faqs?q=charging",
    icon: BatteryCharging,
    title: "Charging & range",
    body: "Home charging, everyday range and getting the most from your ride.",
  },
  {
    href: "/faqs?q=battery",
    icon: ShieldCheck,
    title: "Battery care",
    body: "Practical guidance on storage, routine care and battery health.",
  },
  {
    href: "/faqs?q=service",
    icon: Wrench,
    title: "Service & troubleshooting",
    body: "Understand a vehicle concern and find the right next step.",
  },
  {
    href: "/faqs?q=warranty",
    icon: BookOpen,
    title: "Warranty guidance",
    body: "Know what to check in the coverage issued with your vehicle.",
  },
] as const;

export default function SupportPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [cardsVisible, setCardsVisible] = useState(false);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setCardsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCardsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(trimmed ? `/faqs?q=${encodeURIComponent(trimmed)}` : "/faqs");
  };

  const scrollToSupportForm = () => {
    document
      .getElementById("support-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main
      className={`${plusJakarta.className} min-h-screen w-full overflow-x-clip bg-[#F3F4F6] text-black antialiased`}
    >
      {/* 1. HERO */}
      <section className="w-full bg-[#F3F4F6] py-14 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <AnimatedContent
              distance={30}
              direction="vertical"
              duration={0.65}
              className="lg:col-span-7"
            >
              <span className="mb-4 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                Ozotec Support
              </span>

              <h1 className="text-[48px] leading-[1.05] tracking-[-0.03em] sm:text-[64px] lg:text-[72px]">
                <SplitText
                  text="Here for you."
                  className="block font-medium text-black"
                  delay={30}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.1}
                  textAlign="left"
                />
                <SplitText
                  text="Every step of the ride."
                  className="block font-medium text-neutral-500"
                  delay={40}
                  duration={0.6}
                  ease="power3.out"
                  threshold={0.1}
                  textAlign="left"
                />
              </h1>

              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.6] text-neutral-600 sm:text-[17.5px]">
                From your first charge to everyday care, find a helpful answer
                or a person who can guide you.
              </p>

              <form
                onSubmit={handleSearch}
                className="mt-8 mb-4 flex w-full max-w-[640px] items-center rounded-full bg-white p-2 pl-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
              >
                <Search className="mr-3 h-5 w-5 shrink-0 text-neutral-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try charging, battery or service"
                  aria-label="Search support"
                  className="flex-1 bg-transparent text-[15px] text-black outline-none placeholder:text-neutral-400"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-black px-7 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                  Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-neutral-500">
                <span>Popular:</span>
                {[
                  { label: "Charging at home", q: "charging" },
                  { label: "Range", q: "range" },
                  { label: "Warranty", q: "warranty" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={`/faqs?q=${encodeURIComponent(item.q)}`}
                    className="font-medium text-black underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </AnimatedContent>

            <AnimatedContent
              distance={30}
              direction="vertical"
              duration={0.65}
              delay={0.08}
              className="lg:col-span-5"
            >
              <div className="flex min-h-[380px] w-full flex-col justify-between rounded-[28px] bg-white p-8 shadow-[0_14px_40px_-22px_rgba(0,0,0,0.12)] sm:p-10">
                <div>
                  <div className="mb-6 grid h-11 w-11 place-items-center rounded-xl bg-[#F3F4F6] text-black">
                    <MessageSquare className="h-5 w-5" />
                  </div>

                  <h2 className="text-[26px] font-medium tracking-[-0.02em] text-black">
                    A conversation can help.
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                    Reach the Ozotec team for a vehicle question, purchase
                    guidance or help with ownership.
                  </p>
                </div>

                <div className="mt-8 divide-y divide-black/10 border-t border-black/10">
                  <a
                    href="tel:+919943755556"
                    className="group flex items-center gap-3.5 py-4 transition"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-black" />
                    <div>
                      <span className="block text-xs text-neutral-500">
                        Call Ozotec
                      </span>
                      <span className="text-sm font-semibold text-black group-hover:underline">
                        +91 99437 55556
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:support@ozotecev.com"
                    className="group flex items-center gap-3.5 pt-4 transition"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-black" />
                    <div>
                      <span className="block text-xs text-neutral-500">
                        Email support
                      </span>
                      <span className="text-sm font-semibold text-black group-hover:underline">
                        support@ozotecev.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </section>

      {/* 2. TOPICS */}
      <section id="start-here" className="w-full py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="mb-2.5 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                Start Here
              </span>
              <h2 className="text-[36px] font-medium tracking-[-0.025em] text-black sm:text-[44px]">
                A little guidance goes a long way.
              </h2>
            </div>

            <Link
              href="/faqs"
              className="text-sm font-medium text-black underline-offset-4 hover:underline"
            >
              Browse all FAQs
            </Link>
          </div>

          <div
            ref={cardsRef}
            className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {TOPIC_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  className={`h-full transition-all duration-500 ease-out motion-reduce:transform-none motion-reduce:opacity-100 ${
                    cardsVisible
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-6 scale-[0.98] opacity-0"
                  }`}
                >
                  <Link
                    href={card.href}
                    className="group flex h-full min-h-[260px] flex-col justify-between rounded-[28px] bg-white p-7 text-left shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_-20px_rgba(0,0,0,0.16)] sm:p-8"
                  >
                    <div>
                      <div className="mb-6 grid h-10 w-10 place-items-center rounded-xl bg-[#F3F4F6] text-black">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-xl font-medium tracking-[-0.015em] text-black">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-neutral-600">
                        {card.body}
                      </p>
                    </div>
                    <span className="mt-6 text-sm font-medium text-black group-hover:underline">
                      Find answers
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. COMMON QUESTIONS */}
      <section id="faqs-section" className="w-full py-6 sm:py-10">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-10">
            <div className="mb-7">
              <span className="mb-2 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                Common Questions
              </span>
              <h2 className="text-[30px] font-medium tracking-[-0.025em] text-black sm:text-[36px]">
                Quick answers before you reach out.
              </h2>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl bg-[#F3F4F6] px-6 py-4 transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 text-left"
                    >
                      <span className="text-[15.5px] font-medium text-black sm:text-[17px]">
                        {faq.question}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition ${
                          isOpen ? "bg-black text-white" : "bg-white text-black"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen
                          ? "grid-rows-[1fr] pt-3 opacity-100"
                          : "grid-rows-[0fr] pt-0 opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[820px] pr-10 text-sm leading-relaxed text-neutral-600">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO-TONE SUPPORT BOX */}
      <section className="w-full py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="grid min-h-[460px] w-full grid-cols-1 overflow-hidden rounded-[28px] bg-white shadow-[0_14px_40px_-22px_rgba(0,0,0,0.12)] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-9 sm:p-12 lg:col-span-5 lg:p-14">
              <span className="mb-3 block text-[11.5px] font-semibold tracking-[0.18em] uppercase text-neutral-500">
                Help With Your Vehicle
              </span>
              <h2 className="text-[36px] font-medium leading-[1.08] tracking-[-0.03em] text-black sm:text-[46px]">
                Let&apos;s work out
                <br />
                your next step.
              </h2>
              <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed text-neutral-600">
                Describe what you need help with. The right model details and a
                clear description make it easier to understand your request.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={scrollToSupportForm}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                  Start a support request
                </button>
              </div>

              <p className="mt-4 max-w-[340px] text-xs leading-relaxed text-neutral-500">
                Fill out the form below and our support team will get back to
                you.
              </p>
            </div>

            <div className="flex flex-col justify-center bg-neutral-950 p-9 text-white sm:p-12 lg:col-span-7 lg:p-14">
              <h3 className="mb-7 text-2xl font-medium tracking-[-0.02em]">
                Useful details to have ready
              </h3>

              <div className="space-y-6">
                {[
                  {
                    title: "Your model and purchase details",
                    body: "Keep your invoice and warranty information handy when speaking with support.",
                  },
                  {
                    title: "What you’re experiencing",
                    body: "Explain when it happens and any message displayed on the vehicle.",
                  },
                  {
                    title: "Your location",
                    body: "Share your city and PIN code so the team can advise on the appropriate service option.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-white/70" />
                    <div>
                      <h4 className="text-[15px] font-medium text-white">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/65">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Find Ozotec contact locations</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INLINE SUPPORT FORM */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[28px] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:p-10">
          <SupportFeedbackForm variant="support" />
        </div>
      </div>
    </main>
  );
}