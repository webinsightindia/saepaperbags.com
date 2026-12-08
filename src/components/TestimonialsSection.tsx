import { TESTIMONIALS } from '../data/catalog';

export function TestimonialsSection() {
  return (
    <section className="pt-16 lg:pt-20 pb-8" data-purpose="customer-testimonials" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1B2620] tracking-tight text-balance">
            What Our <span className="font-serif italic font-normal">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className={`${item.cardClass} rounded-[28px] p-8 flex flex-col justify-between shadow-sm border border-[#1B2620]/5`}
            >
              <div className="text-[#1B2620] text-lg tracking-widest mb-4" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className={`${item.quoteTextClass} text-sm sm:text-base leading-relaxed mb-6`}>
                {item.quote}
              </p>
              <p className="font-bold text-[#1B2620] text-sm uppercase tracking-wider">
                {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
