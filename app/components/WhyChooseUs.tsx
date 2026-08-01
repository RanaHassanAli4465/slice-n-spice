import { whyChooseUs } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function WhyChooseUs() {
  return (
    <section className="border-y border-white/5 bg-charcoal/40 py-20 sm:py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The Slice n' Spice Difference"
          subtitle="Eight reasons the city keeps coming back for more."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((f, i) => (
            <div
              key={f.title}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 80}
              className="card-lift glass group relative overflow-hidden rounded-3xl p-6"
            >
              <span
                aria-hidden
                className="absolute -right-6 -top-6 font-display text-7xl font-black text-white/5 transition-colors duration-500 group-hover:text-accent/10"
              >
                0{i + 1}
              </span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/25 to-accent/10 text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                {f.icon}
              </span>
              <h3 className="relative mt-5 font-display text-lg font-bold text-white">
                {f.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-silver">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
