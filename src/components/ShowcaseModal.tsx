import { useEffect } from 'react';
import { X } from 'lucide-react';
import { ShowcaseReel } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ShowcaseModalProps {
  reel: ShowcaseReel | null;
  onClose: () => void;
  onOrderSimilar: (reel: ShowcaseReel) => void;
}

export function ShowcaseModal({ reel, onClose, onOrderSimilar }: ShowcaseModalProps) {
  useEffect(() => {
    if (!reel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reel, onClose]);

  if (!reel) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2620]/55 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-modal-title"
    >
      <div
        className="bg-white rounded-[28px] max-w-xl w-full overflow-hidden shadow-xl border border-[#1B2620]/10 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close showcase preview"
          className="absolute right-4 top-4 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-[#C2E7C9] text-[#1B2620] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-5 aspect-[3/4] sm:aspect-auto sm:h-full bg-[#1B2620] relative">
            <SafeImage
              src={reel.imageUrl}
              alt={reel.title}
              className="w-full h-full object-cover"
              fallbackLabel={reel.title}
            />
          </div>
          <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#4A5951]">{reel.subtitle}</p>
              <h3 id="showcase-modal-title" className="text-2xl font-bold text-[#1B2620]">
                {reel.title}
              </h3>
              <p className="text-sm text-[#4A5951] leading-relaxed">{reel.story}</p>

              <dl className="pt-2 space-y-2 border-t border-[#1B2620]/10 text-xs">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#4A5951] font-medium">Bag Spec</dt>
                  <dd className="text-[#1B2620] font-semibold text-right">{reel.bagUsed}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#4A5951] font-medium">Print Finish</dt>
                  <dd className="text-[#1B2620] font-semibold text-right">{reel.finishNote}</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderSimilar(reel);
              }}
              className="w-full inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1B2620] hover:bg-[#2C3E34] text-white text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Quote Similar Packaging
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
