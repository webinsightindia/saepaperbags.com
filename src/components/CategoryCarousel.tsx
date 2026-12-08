import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface CategoryCarouselProps {
  onSelectCategory: (targetSectionId: string) => void;
}

export function CategoryCarousel({ onSelectCategory }: CategoryCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (delta: number) => {
    scrollContainerRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section className="py-12 lg:py-16" data-purpose="product-categories" id="products">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B2620] tracking-tight text-balance">
            Our <span className="font-serif italic font-normal">Product Categories</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A5951] font-normal">
            Explore our versatile range of eco-friendly, custom-printed paper packaging solutions.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <button
            aria-label="Scroll categories left"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-[#1B2620]/10 text-[#1B2620] hover:bg-[#C2E7C9] absolute -left-5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer"
            onClick={() => scrollByAmount(-320)}
            type="button"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
          >
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.targetSectionId)}
                className={`${category.cardBgClass} rounded-[28px] p-8 flex flex-col transition-transform hover:-translate-y-1 justify-between overflow-hidden flex-none w-[calc(33.333%-16px)] min-w-[280px] shadow-sm border border-[#1B2620]/5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620]`}
              >
                <h3 className="leading-tight font-bold text-[#1B2620] text-left w-full mb-6 break-words text-2xl">
                  {category.title}
                </h3>
                <div
                  className={`w-full h-60 flex items-end justify-center mt-auto ${category.imageBoxClass} rounded-2xl p-4`}
                >
                  <SafeImage
                    alt={category.title}
                    className="max-h-full w-auto object-contain mix-blend-multiply"
                    src={category.imageUrl}
                    fallbackLabel={category.title}
                  />
                </div>
              </button>
            ))}
          </div>

          <button
            aria-label="Scroll categories right"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-[#1B2620]/10 text-[#1B2620] hover:bg-[#C2E7C9] absolute -right-5 top-1/2 -translate-y-1/2 z-10 transition-colors cursor-pointer"
            onClick={() => scrollByAmount(320)}
            type="button"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
