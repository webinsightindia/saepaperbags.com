import { useState } from 'react';
import {
  FOOD_BAKERY_BAGS,
  KRAFT_PAPER_BAGS,
  LUXURY_BOUTIQUE_BAGS,
  ProductItem,
  ShowcaseReel,
} from './data/catalog';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CategoryCarousel } from './components/CategoryCarousel';
import { ProductCarouselSection } from './components/ProductCarouselSection';
import { BagsInActionSection } from './components/BagsInActionSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ClientLogosMarquee } from './components/ClientLogosMarquee';
import { QuotePrefill, QuoteSection } from './components/QuoteSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShowcaseModal } from './components/ShowcaseModal';

export default function App() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [activeReel, setActiveReel] = useState<ShowcaseReel | null>(null);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleGetQuoteForProduct = (product: ProductItem) => {
    setQuotePrefill({
      category: product.category,
      productLabel: product.name,
      details: `Interested in ${product.name} (${product.moq}). Standard specs: ${product.specs.material}, ${product.specs.gsmRange}. Please share pricing and customization options.`,
    });
    scrollToSection('quote');
  };

  const handleQuoteFromReel = (reel: ShowcaseReel) => {
    setQuotePrefill({
      category: reel.quoteCategory,
      productLabel: `${reel.bagUsed} (${reel.title} style)`,
      details: `Interested in packaging similar to ${reel.title}: ${reel.bagUsed} with ${reel.finishNote}. Please share a custom quote.`,
    });
    scrollToSection('quote');
  };

  return (
    <div className="min-h-screen bg-[#F4F6F5] text-[#1B2620] font-sans antialiased">
      <Header onNavigate={scrollToSection} />

      <main>
        <HeroSection onQuickQuote={() => scrollToSection('quote')} />

        <CategoryCarousel onSelectCategory={scrollToSection} />

        <ProductCarouselSection
          id="kraft-paper-bags"
          dataPurpose="kraft-paper-bags-grid"
          sectionClassName="pt-10 pb-8"
          heading={
            <>
              <span className="font-serif italic font-normal">Kraft Paper</span> Bags
            </>
          }
          products={KRAFT_PAPER_BAGS}
          onGetQuote={handleGetQuoteForProduct}
          onInspectProduct={setActiveProduct}
        />

        <ProductCarouselSection
          id="food-bakery-bags"
          dataPurpose="food-bakery-bags-grid"
          sectionClassName="py-8"
          heading={
            <>
              Custom Printed <span className="font-serif italic font-normal">Food &amp; Bakery</span>{' '}
              Bags
            </>
          }
          products={FOOD_BAKERY_BAGS}
          onGetQuote={handleGetQuoteForProduct}
          onInspectProduct={setActiveProduct}
        />

        <ProductCarouselSection
          id="luxury-boutique-bags"
          dataPurpose="luxury-boutique-bags-grid"
          sectionClassName="pt-8 pb-16"
          heading={
            <>
              <span className="font-serif italic font-normal">Luxury Boutique</span> &amp; Retail
              Bags
            </>
          }
          products={LUXURY_BOUTIQUE_BAGS}
          onGetQuote={handleGetQuoteForProduct}
          onInspectProduct={setActiveProduct}
        />

        <BagsInActionSection onSelectReel={setActiveReel} />

        <TestimonialsSection />

        <ClientLogosMarquee />

        <QuoteSection prefill={quotePrefill} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onRequestQuote={handleGetQuoteForProduct}
      />

      <ShowcaseModal
        reel={activeReel}
        onClose={() => setActiveReel(null)}
        onOrderSimilar={handleQuoteFromReel}
      />
    </div>
  );
}
