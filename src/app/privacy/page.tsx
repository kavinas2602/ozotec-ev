import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function PrivacyPage() {
  return (
    <main
      className={`${plusJakarta.className} min-h-screen bg-[#F4F7F2] text-[#5C6955] antialiased`}
    >
      <div className="mx-auto max-w-[1180px] px-6 pt-16 pb-24">
        <div className="max-w-[660px]">
          {/* Eyebrow */}
          <span className="mb-4 block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5C6955]">
            YOUR INFORMATION
          </span>

          {/* Main Heading */}
          <h1 className="mb-6 text-[36px] leading-[1.1] tracking-[-0.03em] sm:text-[44px]">
            <span className="block font-medium text-[#1C2520]">
              Privacy notice
            </span>
            <span className="block font-medium tracking-[-0.025em] text-[#627D5E]">
              for this test experience.
            </span>
          </h1>

          {/* Lead Paragraph */}
          <p className="mb-10 text-[14.5px] font-normal leading-[1.64] text-[#5C6955]">
            This website is a private design and functionality preview for
            Ozotec. Its forms operate in test mode while the public ERP
            integration is being planned.
          </p>

          {/* Sections */}
          <div className="space-y-9">
            <section>
              <h2 className="mb-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-[#1C2520]">
                Test forms
              </h2>
              <p className="text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                Information entered in the test forms stays in the current
                page&apos;s memory. Creating a test request displays a local
                test reference. It does not send your details to Ozotec, create
                a production lead, book an appointment or collect a payment.
                Closing the form clears the test details.
              </p>
            </section>

            <section>
              <h2 className="mb-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-[#1C2520]">
                Preferences and analytics
              </h2>
              <p className="text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                Vehicle comparison selections and calculator inputs stay in the
                current browsing session. The site emits limited interaction
                events inside the browser for future analytics integration. No
                analytics service receives these events in this preview, and
                form values are not included.
              </p>
            </section>

            <section>
              <h2 className="mb-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-[#1C2520]">
                External links
              </h2>
              <p className="text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                Telephone, email, manufacturer PDF and Google Maps links open
                their respective services. Those services have their own terms
                and privacy practices. The hosting platform may process
                technical access information under its own policies.
              </p>
            </section>

            <section>
              <h2 className="mb-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-[#1C2520]">
                Before a public launch
              </h2>
              <p className="text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                A production privacy notice must describe the actual data
                controller, purposes, retention periods, consent choices,
                service providers and contact process used by the finalized
                booking and ERP services. This preview notice does not replace
                that production policy.
              </p>
            </section>

            <section>
              <h2 className="mb-2.5 text-[17.5px] font-semibold tracking-[-0.015em] text-[#1C2520]">
                Questions
              </h2>
              <p className="mb-3 text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                Contact Ozotec at{" "}
                <a
                  href="mailto:support@ozotecev.com"
                  className="text-[#5C6955] underline decoration-[#5C6955]/60 underline-offset-4 transition hover:text-[#1C2520] hover:decoration-[#1C2520]"
                >
                  support@ozotecev.com
                </a>{" "}
                or{" "}
                <a
                  href="tel:+919943755556"
                  className="text-[#5C6955] underline decoration-[#5C6955]/60 underline-offset-4 transition hover:text-[#1C2520] hover:decoration-[#1C2520]"
                >
                  +91 99437 55556
                </a>
                .
              </p>
              <p className="text-[13.5px] font-normal leading-[1.64] text-[#5C6955]">
                Preview notice prepared on 14 December 2026.
              </p>
            </section>
          </div>

          {/* Return Button */}
          <div className="mt-9">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-full border border-[#DCE2DE] bg-white px-6 py-2.5 text-[13px] font-semibold text-[#1C2520] transition hover:border-[#627D5E] hover:bg-[#F3F6F2]"
            >
              Return to Ozotec
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}