import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ProductItem } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestQuote: (product: ProductItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onRequestQuote,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `Hi S.A. Enterprises, I would like pricing and sample info for ${product.name} (${product.moq}).`
  )}`;

  const specRows = [
    { label: 'Paper Material', value: product.specs.material },
    { label: 'Weight (GSM)', value: product.specs.gsmRange },
    { label: 'Handle Style', value: product.specs.handleType },
    { label: 'Printing Options', value: product.specs.printingOptions },
    { label: 'Standard Sizes', value: product.specs.standardSizes },
    { label: 'Production Lead Time', value: product.specs.leadTime },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2620]/50 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="bg-white rounded-[28px] max-w-2xl w-full p-6 sm:p-8 shadow-xl border border-[#1B2620]/10 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product specifications"
          className="absolute right-5 top-5 w-10 h-10 rounded-full bg-[#F4F6F5] hover:bg-[#C2E7C9] text-[#1B2620] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          <div className="sm:col-span-5 bg-[#F4F6F5] rounded-2xl p-6 h-64 flex items-center justify-center">
            <SafeImage
              src={product.imageUrl}
              alt={product.name}
              className="max-h-full w-auto object-contain mix-blend-multiply"
              fallbackLabel={product.name}
            />
          </div>

          <div className="sm:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#4A5951]">
                {product.category} <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums">{product.moq}</span>
              </p>
              <h3
                id="product-modal-title"
                className="text-2xl font-bold text-[#1B2620] mt-1 pr-8"
              >
                {product.name}
              </h3>
              <p className="text-sm text-[#4A5951] leading-relaxed mt-2">{product.summary}</p>
            </div>

            <dl className="divide-y divide-[#1B2620]/10 border-y border-[#1B2620]/10 text-sm">
              {specRows.map((row) => (
                <div key={row.label} className="py-2.5 flex justify-between gap-4">
                  <dt className="text-[#4A5951] font-medium">{row.label}</dt>
                  <dd className="text-[#1B2620] font-semibold text-right">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product);
                }}
                className="flex-1 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Request Quote
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#C2E7C9] hover:bg-[#A8DCB0] text-[#1B2620] text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
