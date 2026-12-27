import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import { Quote, Star } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { testimonialsData } from '../../data/testimonialsData';
import { siteConfig } from '../../config/siteConfig';

export default function Testimonials() {
  // Never display fabricated testimonials — render only when genuine reviews are provided
  if (!siteConfig.features.showTestimonials || testimonialsData.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-[#F7F4EF]">
      <Container wide>
        <SectionHeading
          eyebrow="Client Notes"
          title="Words From Our Clients."
          align="center"
          className="mb-10 sm:mb-12 lg:mb-14"
        />

        <Swiper
          modules={[Pagination, Navigation]}
          spaceBetween={28}
          slidesPerView={1}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: Math.min(3, testimonialsData.length) },
          }}
          className="pb-14"
        >
          {testimonialsData.map((item) => (
            <SwiperSlide key={item.id}>
              <article className="h-full bg-[#FFFFFF] border border-[#292522]/10 p-8 sm:p-10 flex flex-col gap-6">
                <Quote className="w-6 h-6 text-[#9A8170]/70" strokeWidth={1.25} />
                <p className="font-serif text-xl sm:text-[22px] font-light leading-[1.55] text-[#292522] flex-1">
                  “{item.quote}”
                </p>
                <div className="pt-5 border-t border-[#292522]/10 space-y-1.5">
                  {typeof item.rating === 'number' && item.rating > 0 && (
                    <div className="flex items-center gap-1 text-[#9A8170]" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: Math.min(5, Math.round(item.rating)) }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  )}
                  <p className="text-sm font-medium text-[#292522]">{item.clientName}</p>
                  {item.service && (
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#766B63]">
                      {item.service}
                    </p>
                  )}
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
}
