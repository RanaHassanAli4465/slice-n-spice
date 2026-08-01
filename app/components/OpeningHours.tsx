"use client";

import { useEffect, useState } from "react";
import { FaClock } from "react-icons/fa";
import SectionHeading from "./SectionHeading";

type Status = { key: "open" | "soon" | "closed"; label: string };

function computeStatus(): Status {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const opens = 17 * 60; // 5:00 PM
  const closes = 25 * 60; // 1:00 AM next day
  const isOpen = mins >= opens || mins < closes - 24 * 60;
  const isSoon = mins >= 14 * 60 && mins < opens; // within 3h of opening
  if (isOpen) return { key: "open", label: "Open Now" };
  if (isSoon) return { key: "soon", label: "Opening Soon" };
  return { key: "closed", label: "Closed Now" };
}

const days = [
  { name: "Monday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Tuesday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Wednesday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Thursday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Friday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Saturday", hours: "5:00 PM – 1:00 AM", open: true },
  { name: "Sunday", hours: "Opens at 5 PM", open: true },
];

export default function OpeningHours() {
  const [status, setStatus] = useState<Status>({ key: "closed", label: "Closed Now" });

  useEffect(() => {
    const update = () => setStatus(computeStatus());
    update();
    const t = window.setInterval(update, 60_000);
    return () => window.clearInterval(t);
  }, []);

  const today = new Date().getDay(); // 0 = Sunday
  const todayName = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][today];

  const badgeCls =
    status.key === "open"
      ? "bg-emerald-500/15 text-emerald-400 border-emerald-400/40"
      : status.key === "soon"
        ? "bg-amber-500/15 text-amber-400 border-amber-400/40"
        : "bg-red-500/15 text-red-400 border-red-400/40";

  return (
    <section className="border-y border-white/5 bg-charcoal/40 py-20 sm:py-24">
      <div className="container-px">
        <SectionHeading
          eyebrow="Opening Hours"
          title="Come Hungry, Anytime"
          subtitle="We're open every single day. Your evening plans just got better."
        />

        <div
          data-aos="fade-up"
          className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-charcoal to-ink shadow-2xl shadow-black/40"
        >
          {/* Live status */}
          <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-8 py-6 sm:flex-row">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <FaClock className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-xl font-bold text-white">
                  Today · {todayName}
                </p>
                <p className="text-sm text-silver">5:00 PM – 1:00 AM</p>
              </div>
            </div>
            <span
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold ${badgeCls}`}
              role="status"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-current" />
              </span>
              {status.label}
            </span>
          </div>

          {/* Week */}
          <ul className="divide-y divide-white/5 px-8">
            {days.map((d) => {
              const isToday = d.name === todayName;
              return (
                <li
                  key={d.name}
                  className={`flex items-center justify-between py-4 ${
                    isToday ? "text-accent" : ""
                  }`}
                >
                  <span className="flex items-center gap-3 text-sm font-medium">
                    {d.name}
                    {isToday && (
                      <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase text-ink">
                        Today
                      </span>
                    )}
                  </span>
                  <span className={`text-sm ${isToday ? "font-semibold text-accent" : "text-silver"}`}>
                    {d.hours}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
