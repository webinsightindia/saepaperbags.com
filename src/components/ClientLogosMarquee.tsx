import { CLIENT_LOGO_ROWS } from '../data/catalog';

export function ClientLogosMarquee() {
  return (
    <section className="pt-4 pb-16 lg:pb-20" data-purpose="client-logos-marquee" id="client-logos">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="marquee-wrapper overflow-hidden relative space-y-5 py-4">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[#F4F6F5] via-[#F4F6F5]/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[#F4F6F5] via-[#F4F6F5]/80 to-transparent z-10" />

          {CLIENT_LOGO_ROWS.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className={`${
                row.direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
              } items-center gap-12`}
            >
              <div className="flex items-center gap-8 shrink-0 text-[#4A5951] font-semibold text-sm tracking-widest uppercase">
                {[...row.brands, ...row.brands].map((brand, idx) => (
                  <span
                    key={`${brand}-${idx}`}
                    className="px-6 py-3 rounded-full bg-white border border-[#1B2620]/5 shadow-sm whitespace-nowrap"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
