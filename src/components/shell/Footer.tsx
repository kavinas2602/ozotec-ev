import Link from 'next/link';
import { Separator } from './ui/separator';

export default function Footer() {
  return (
    <footer className="bg-[#1F4532] text-white/80">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-14">
        {/* Main Footer Layout */}
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Brand Column */}
          <div className="lg:w-5/12 space-y-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <Link href="/" className="inline-flex items-center">
              <div className="h-9 px-4 border border-dashed border-white/35 bg-white/5 flex items-center justify-center text-xs font-medium tracking-[0.18em] uppercase text-white/80">
                Ozotec EV Logo
              </div>
            </Link>

            <h2 className="text-2xl sm:text-[28px] font-normal leading-snug text-white">
              Innovation to
              <br />
              Serve Society
            </h2>

            <p className="text-sm text-white/70">
              Electric two-wheelers. Made in India.
            </p>
          </div>

          {/* Link Columns: 2 on top, 3rd centered on 2nd row on mobile */}
          <div className="lg:w-7/12 flex flex-wrap justify-center lg:justify-between gap-x-6 gap-y-10 text-center lg:text-left">
            <div className="w-[45%] lg:w-auto">
              <h3 className="text-sm font-semibold text-white mb-4">Explore</h3>
              <ul className="space-y-3.5 text-sm">
                <li><Link href="/vehicles" className="hover:text-white transition-colors">Our vehicles</Link></li>
                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing &amp; configurations</Link></li>
                <li><Link href="/compare" className="hover:text-white transition-colors">Compare models</Link></li>
                <li><Link href="/pricing#calculator" className="hover:text-white transition-colors">Savings calculator</Link></li>
                <li><Link href="/test-ride" className="hover:text-white transition-colors">Book a test ride</Link></li>
              </ul>
            </div>

            <div className="w-[45%] lg:w-auto">
              <h3 className="text-sm font-semibold text-white mb-4">Own electric</h3>
              <ul className="space-y-3.5 text-sm">
                <li><Link href="/ownership#charging" className="hover:text-white transition-colors">Charging &amp; range</Link></li>
                <li><Link href="/ownership#battery" className="hover:text-white transition-colors">Battery &amp; warranty</Link></li>
                <li><Link href="/find-dealer" className="hover:text-white transition-colors">Find Ozotec</Link></li>
                <li><Link href="/support" className="hover:text-white transition-colors">Support centre</Link></li>
                <li><Link href="/faqs" className="hover:text-white transition-colors">FAQs</Link></li>
              </ul>
            </div>

            <div className="w-[45%] lg:w-auto">
              <h3 className="text-sm font-semibold text-white mb-4">Grow with us</h3>
              <ul className="space-y-3.5 text-sm">
                <li><Link href="/about" className="hover:text-white transition-colors">About Ozotec</Link></li>
                <li><Link href="/partner#dealerships" className="hover:text-white transition-colors">Dealerships</Link></li>
                <li><Link href="/partner#fleet" className="hover:text-white transition-colors">Fleet solutions</Link></li>
                <li><a href="mailto:support@ozotecev.com" className="hover:text-white transition-colors">support@ozotecev.com</a></li>
                <li><a href="tel:+919943755556" className="hover:text-white transition-colors">+91 99437 55556</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Legal Bar */}
        <Separator className="mt-14 mb-8 bg-white/15" />
        <div className="flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-white/70 text-center lg:text-left">
          <p>© 2026 Ozotec Automobile Private Limited.</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy notice
            </Link>
            <Link href="/support" className="hover:text-white transition-colors">
              Contact &amp; support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}