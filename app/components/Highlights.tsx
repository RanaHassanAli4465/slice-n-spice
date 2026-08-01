import { FaCheck } from "react-icons/fa";
import { highlights } from "../data/site";

export default function Highlights() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-px">
        <h2
          data-aos="fade-up"
          className="mb-8 text-center font-display text-3xl font-bold text-white sm:text-4xl"
        >
          Popular <span className="text-gradient">Highlights</span>
        </h2>
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {highlights.map((h, i) => (
            <span
              key={h}
              data-aos="zoom-in"
              data-aos-delay={i * 50}
              className="card-lift glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-accent/60 hover:bg-accent/10"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-ink">
                <FaCheck aria-hidden />
              </span>
              {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
