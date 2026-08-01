import { FaStar } from "react-icons/fa";
import { ratingBreakdown, site } from "../data/site";

export default function ReviewSummary() {
  const total = ratingBreakdown.reduce((n, r) => n + r.count, 0);

  return (
    <section className="border-y border-white/5 bg-charcoal/40 py-20 sm:py-24">
      <div className="container-px grid items-center gap-10 lg:grid-cols-2">
        {/* Overall rating */}
        <div data-aos="fade-right" className="text-center lg:text-left">
          <span className="mb-3 inline-block rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Review Summary
          </span>
          <div className="flex flex-col items-center gap-2 lg:items-start">
            <div className="flex items-end gap-3">
              <span className="font-display text-7xl font-black text-gradient">
                {site.rating}
              </span>
              <div className="mb-2 flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    className={`h-5 w-5 ${i < 5 ? "" : "opacity-25"}`}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-silver">
              Based on <span className="font-semibold text-white">{total} reviews</span> ·
              Overall rating
            </p>
          </div>
        </div>

        {/* Progress bars */}
        <div data-aos="fade-left" data-aos-delay="150" className="space-y-4">
          {ratingBreakdown.map((r) => {
            const pct = total ? Math.round((r.count / total) * 100) : 0;
            return (
              <div key={r.stars} className="flex items-center gap-4">
                <span className="flex w-16 items-center gap-1 text-sm font-medium text-silver">
                  {r.stars} <FaStar className="h-3 w-3 text-accent" aria-hidden />
                </span>
                <div
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label={`${r.stars} star reviews`}
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-orange-500 transition-all duration-1000"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-8 text-right text-sm font-semibold text-white">
                  {pct}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
