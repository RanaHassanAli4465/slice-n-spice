"use client";

import { FaStar, FaQuoteLeft, FaCheckCircle } from "react-icons/fa";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { reviews } from "../data/site";
import SectionHeading from "./SectionHeading";

function Stars({ count }: { count: number }) {
  return (
    <span
      className="flex items-center gap-0.5 text-accent"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className={`h-4 w-4 ${i < count ? "" : "opacity-25"}`} aria-hidden />
      ))}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="container-px">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="What Our Guests Say"
          subtitle="Real words from real people who have loved the Slice n' Spice experience."
        />

        <Swiper
          data-aos="fade-up"
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          loop
          autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="!pb-14"
        >
          {reviews.map((r) => (
            <SwiperSlide key={r.name} className="!h-auto">
              <article className="card-lift glass relative flex h-full flex-col rounded-3xl p-7">
                <FaQuoteLeft className="absolute right-6 top-6 h-8 w-8 text-accent/20" aria-hidden />
                <Stars count={r.rating} />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-silver">
                  “{r.text}”
                </blockquote>
                <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <Image
                    src={r.avatar}
                    alt={`${r.name} avatar`}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full border-2 border-accent/50 object-cover"
                  />
                  <div className="flex-1">
                    <p className="flex items-center gap-1.5 font-semibold text-white">
                      {r.name}
                      <span title="Verified" className="text-accent">
                        <FaCheckCircle className="h-3.5 w-3.5" aria-hidden />
                      </span>
                    </p>
                    <span className="mt-1 inline-block rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-medium text-accent">
                      {r.badge}
                    </span>
                  </div>
                </footer>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
