"use client";

import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import { faqs } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="border-y border-white/5 bg-charcoal/40 py-20 sm:py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, Answered"
          subtitle="Everything you might want to know before you visit."
        />

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const open = openIdx === i;
            return (
              <div
                key={f.q}
                data-aos="fade-up"
                data-aos-delay={i * 60}
                className={`glass overflow-hidden rounded-2xl transition-colors duration-300 ${
                  open ? "border-accent/40" : ""
                }`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-semibold text-white">{f.q}</span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      open ? "bg-accent text-ink rotate-180" : "bg-white/10 text-accent"
                    }`}
                  >
                    {open ? (
                      <FaMinus className="h-3.5 w-3.5" aria-hidden />
                    ) : (
                      <FaPlus className="h-3.5 w-3.5" aria-hidden />
                    )}
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  className={`grid transition-all duration-300 ease-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-silver">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
