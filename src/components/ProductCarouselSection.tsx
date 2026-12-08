import { ReactNode, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductItem } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductCarouselSectionProps {
  id: string;
  dataPurpose: string;
  sectionClassName?: string;
  heading: ReactNode;
  products: ProductItem[];
  onGetQuote: (product: ProductItem) => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function ProductCarouselSection({
  id,
  dataPurpose,
  sectionClassName = 'py-8',
  heading,
  products,
  onGetQuote,
  onInspectProduct,
}: ProductCarouselSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (delta: number) => {
    scrollContainerRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section className={sectionClassName} data-purpose={dataPurpose} id={id}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto relative">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1B2620] tracking-tight text-left mb-8">
            {heading}
          </h2>

          <button
            aria-label="Scroll products left"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-[#1B2620]/10 text-[#1B2620] hover:bg-[#C2E7C9] absolute -left-5 top-[58%] -translate-y-1/2 z-10 transition-colors cursor-pointer"
            onClick={() => scrollByAmount(-320)}
            type="button"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto scroll-smooth gap-6 no-scrollbar pb-2"
          >
            {products.map((product) => {
              const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
                `Hi S.A. Enterprises, I would like to inquire about the ${product.name} (${product.moq}).`
              )}`;

              return (
                <article
                  key={product.id}
                  className="bg-white rounded-[24px] border border-[#1B2620]/5 shadow-sm p-6 flex flex-col justify-between transition-transform hover:-translate-y-1 flex-none w-[calc(25%-18px)] min-w-[240px]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onInspectProduct(product)}
                      className="w-full bg-[#F4F6F5] rounded-2xl p-6 h-60 flex items-center justify-center mb-5 cursor-pointer hover:bg-[#EBF0ED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620]"
                      aria-label={`View specifications for ${product.name}`}
                    >
                      <SafeImage
                        alt={product.name}
                        className="max-h-full w-auto object-contain mix-blend-multiply"
                        src={product.imageUrl}
                        fallbackLabel={product.name}
                      />
                    </button>
                    <h3 className="text-lg font-bold text-[#1B2620] mb-1">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        className="text-left hover:underline decoration-[#1B2620]/40 underline-offset-4 cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </h3>
                    <p className="text-xs font-medium text-[#4A5951] mb-5 tabular-nums">
                      {product.moq}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 mt-auto">
                    <button
                      type="button"
                      onClick={() => onGetQuote(product)}
                      className="flex-1 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620]"
                    >
                      Get Quote
                    </button>
                    <a
                      aria-label={`Inquire about ${product.name} on WhatsApp`}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#C2E7C9] hover:bg-[#A8DCB0] text-[#1B2620] shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620]"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406.016.594.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.656.188.328.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.625 1.609.328.156.516.125.703-.094.188-.219.813-.953 1.031-1.281.219-.328.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                      </svg>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            aria-label="Scroll products right"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm border border-[#1B2620]/10 text-[#1B2620] hover:bg-[#C2E7C9] absolute -right-5 top-[58%] -translate-y-1/2 z-10 transition-colors cursor-pointer"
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
