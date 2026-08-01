import Image from "next/image";
import {
  FaStar,
  FaMapMarkerAlt,
  FaUtensils,
  FaClock,
  FaCalendarCheck,
} from "react-icons/fa";
import { site } from "../data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80&auto=format&fit=crop"
          alt="Premium dining ambiance at Slice n' Spice"
          fill
          sizes="100vw"
          preload
          className="animate-kenburns object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(13,13,13,0.65)_100%)]" />
      </div>

      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-accent/20 blur-[120px]"
      />

      {/* Content */}
      <div className="container-px relative z-10 flex flex-col items-center pb-28 pt-32 text-center">
        <span
          data-aos="fade-down"
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white sm:text-sm"
        >
          <span className="flex items-center gap-1 text-accent">
            <FaStar className="h-3.5 w-3.5" aria-hidden />
            4.8
          </span>
          <span className="text-white/40">•</span>
          <span>20+ Reviews</span>
          <span className="text-white/40">•</span>
          <span>Dine-In Available</span>
        </span>

        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="font-display text-5xl font-black leading-tight text-white sm:text-7xl lg:text-8xl"
        >
          Slice <span className="text-gradient">n&apos; Spice</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="250"
          className="mt-5 text-sm font-light tracking-[0.35em] text-silver uppercase sm:text-lg"
        >
          Fresh <span className="text-accent">•</span> Delicious{" "}
          <span className="text-accent">•</span> Memorable
        </p>

        <p
          data-aos="fade-up"
          data-aos-delay="350"
          className="mt-3 max-w-md text-sm leading-relaxed text-silver/80 sm:text-base"
        >
          Premium BBQ, fresh burgers & the city&apos;s favourite chai — open daily
          at 5 PM.
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="450"
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a href="#menu" className="btn-primary">
            <FaUtensils className="h-4 w-4" aria-hidden />
            View Menu
          </a>
          <a href="#reservation" className="btn-primary">
            <FaCalendarCheck className="h-4 w-4" aria-hidden />
            Reserve Table
          </a>
          <a
            href={site.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
            Get Directions
          </a>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="550"
          className="glass mt-12 grid w-full max-w-3xl grid-cols-2 gap-4 rounded-3xl p-5 sm:grid-cols-4 sm:gap-2 sm:p-4"
        >
          {[
            { icon: <FaStar className="h-4 w-4" aria-hidden />, label: "4.8 Rating", sub: "Google reviews" },
            { icon: <FaUtensils className="h-4 w-4" aria-hidden />, label: "Dine-In", sub: "Available" },
            { icon: <FaClock className="h-4 w-4" aria-hidden />, label: "Open Daily", sub: "5 PM onwards" },
            { icon: <FaMapMarkerAlt className="h-4 w-4" aria-hidden />, label: "Rahim Yar Khan", sub: "Jamia Islamia Rd" },
          ].map((b) => (
            <div
              key={b.label}
              className="flex flex-col items-center gap-1 rounded-2xl px-3 py-3 text-center transition-colors hover:bg-white/5"
            >
              <span className="text-accent">{b.icon}</span>
              <span className="text-sm font-semibold text-white">{b.label}</span>
              <span className="text-xs text-silver/70">{b.sub}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#info"
        aria-label="Scroll to explore"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-silver/70 transition-colors hover:text-accent sm:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Explore</span>
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-current p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-accent" />
        </span>
      </a>
    </section>
  );
}
