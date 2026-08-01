"use client";

import { useEffect, useRef, useState } from "react";
import { FaStar } from "react-icons/fa";
import { stats } from "../data/site";

function useCountUp(target: number, decimals: number, start: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const duration = 1800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, decimals]);

  return value.toFixed(decimals);
}

function Counter({ stat, start }: { stat: (typeof stats)[number]; start: boolean }) {
  const value = useCountUp(stat.value, stat.decimals, start);
  return (
    <div className="glass card-lift flex flex-col items-center rounded-3xl p-8 text-center">
      <p className="font-display text-5xl font-black text-gradient sm:text-6xl">
        {value}
        {stat.suffix}
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.2em] text-silver">
        {stat.label}
      </p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStart(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[160px]"
      />
      <div className="container-px relative">
        <div className="mb-12 flex items-center justify-center gap-2 text-accent" data-aos="fade-up">
          <FaStar className="h-5 w-5" aria-hidden />
          <span className="text-sm font-semibold uppercase tracking-[0.25em]">
            Rated 4.8 by our guests
          </span>
        </div>
        <div ref={ref} className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} data-aos="zoom-in" data-aos-delay={i * 100}>
              <Counter stat={s} start={start} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
