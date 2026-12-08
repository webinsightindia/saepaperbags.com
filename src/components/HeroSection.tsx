import { BRAND_ASSETS } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onQuickQuote: () => void;
}

export function HeroSection({ onQuickQuote }: HeroSectionProps) {
  return (
    <section id="top" className="relative pt-6 pb-12 lg:pt-8 lg:pb-16" data-purpose="hero-banner">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#C2E7C9] via-[#D4EED9] to-[#A8DCB0] px-8 py-14 sm:px-12 lg:px-16 lg:py-20 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline & CTA */}
            <div className="lg:col-span-6 space-y-6 relative z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#1B2620] leading-[1.1] tracking-tight text-balance">
                Custom Printed
                <br />
                <span className="font-serif italic font-normal">Paper Packaging</span>
                <br />
                Bags
              </h1>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={onQuickQuote}
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs sm:text-sm font-semibold uppercase tracking-widest shadow-md transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] focus-visible:ring-offset-2 focus-visible:ring-offset-[#C2E7C9]"
                >
                  Get a Quick Quote
                </button>
              </div>
            </div>

            {/* Right Column: 3-Bag Product Showcase Composition */}
            <div className="lg:col-span-6 relative flex items-end justify-center min-h-[300px] lg:min-h-[380px]">
              <SafeImage
                alt="Three custom printed kraft paper packaging bags"
                className="w-full max-w-md lg:max-w-lg h-auto object-contain mix-blend-multiply brightness-[1.04] contrast-[1.05]"
                src={BRAND_ASSETS.heroBagsUrl}
                fallbackLabel="Custom Printed Kraft Paper Bags"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
