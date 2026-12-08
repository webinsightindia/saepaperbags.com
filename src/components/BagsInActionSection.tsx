import { Play } from 'lucide-react';
import { SHOWCASE_REELS, ShowcaseReel } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface BagsInActionSectionProps {
  onSelectReel: (reel: ShowcaseReel) => void;
}

export function BagsInActionSection({ onSelectReel }: BagsInActionSectionProps) {
  return (
    <section
      className="relative bg-[#C2E7C9]/45 py-16 lg:py-24 overflow-hidden"
      data-purpose="bags-in-action"
      id="bags-in-action"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B2620] tracking-tight text-balance">
            See Our <span className="font-serif italic font-normal">Bags in Action</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4A5951] font-normal">
            Real businesses and customers using S.A. Enterprises packaging every day.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-center max-w-6xl mx-auto py-6 pb-16">
          {SHOWCASE_REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => onSelectReel(reel)}
              aria-label={`View showcase story for ${reel.title}`}
              className={`aspect-[9/16] rounded-[24px] overflow-hidden relative group shadow-md ${reel.tiltClass} text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2620] focus-visible:ring-offset-4 focus-visible:ring-offset-[#C2E7C9]`}
            >
              <SafeImage
                alt={reel.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={reel.imageUrl}
                fallbackLabel={reel.title}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center text-white border border-white/50 shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-6 h-6 fill-current ml-0.5" />
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#1B2620]/85 via-[#1B2620]/40 to-transparent flex flex-col justify-end p-5">
                <h3 className="text-white font-bold text-lg leading-tight">{reel.title}</h3>
                <p className="text-white/85 text-xs font-medium mt-0.5">{reel.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
