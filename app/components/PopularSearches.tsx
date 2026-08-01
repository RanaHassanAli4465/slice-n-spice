import { popularSearches } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function PopularSearches() {
  return (
    <section className="border-y border-white/5 bg-charcoal/40 py-16 sm:py-20">
      <div className="container-px">
        <SectionHeading
          eyebrow="Explore"
          title="Popular Searches"
          subtitle="What people around Rahim Yar Khan are looking for."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {popularSearches.map((s, i) => (
            <div
              key={s.label}
              data-aos="zoom-in"
              data-aos-delay={i * 60}
              className="card-lift glass group flex flex-col items-start gap-4 rounded-3xl p-5"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-3xl transition-all duration-300 group-hover:scale-110 group-hover:bg-accent-soft">
                {s.icon}
              </span>
              <div>
                <p className="font-semibold text-white">{s.label}</p>
                <p className="mt-0.5 text-xs text-silver">{s.desc}</p>
              </div>
              <span
                aria-hidden
                className="mt-auto text-accent opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
              >
                →
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
