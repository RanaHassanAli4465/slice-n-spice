"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  FaCalendarCheck,
  FaUserAlt,
  FaPhoneAlt,
  FaUsers,
  FaRegCalendarAlt,
  FaClock,
  FaCommentDots,
} from "react-icons/fa";
import { useApp } from "./AppProvider";
import { site } from "../data/site";
import SectionHeading from "./SectionHeading";

const inputCls =
  "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 pl-11 text-sm text-white placeholder:text-silver/50 outline-none transition-colors focus:border-accent focus:bg-white/[0.07]";

const iconCls =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-silver/60";

export default function Reservation() {
  const { toast } = useApp();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    guests: "2",
    date: "",
    time: "20:00",
    note: "",
  });

  const set = (k: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast(
      `Reservation request received for ${form.guests} guest(s) on ${form.date}. We'll confirm on ${form.phone}.`,
      "success"
    );
    setForm((f) => ({ ...f, name: "", phone: "", note: "" }));
  };

  return (
    <section id="reservation" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-accent/10 blur-[150px]"
      />
      <div className="container-px">
        <SectionHeading
          eyebrow="Reservation"
          title="Book Your Table"
          subtitle="Plan the perfect evening. Reserve your spot in under a minute."
        />

        <div
          data-aos="zoom-in"
          className="glass mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] lg:grid-cols-2"
        >
          {/* Visual side */}
          <div className="relative hidden min-h-[540px] lg:block">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=75&auto=format&fit=crop"
              alt="Reserve a table at Slice n' Spice"
              fill
              sizes="50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-black/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <span className="mb-3 inline-block rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                Limited tables nightly
              </span>
              <h3 className="font-display text-3xl font-bold text-white">
                Your table is waiting.
              </h3>
              <p className="mt-2 text-sm text-silver">
                Book ahead for families, friends and special celebrations.
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="relative block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Name</span>
                <FaUserAlt className={iconCls} aria-hidden />
                <input
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Full name"
                  className={inputCls}
                  autoComplete="name"
                />
              </label>
              <label className="relative block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Phone</span>
                <FaPhoneAlt className={iconCls} aria-hidden />
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={set("phone")}
                  placeholder="+92 3xx xxxxxxx"
                  className={inputCls}
                  autoComplete="tel"
                />
              </label>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <label className="relative block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Guests</span>
                <FaUsers className={iconCls} aria-hidden />
                <select value={form.guests} onChange={set("guests")} className={inputCls}>
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                    <option key={n} value={n} className="bg-charcoal">
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                  <option value="15+" className="bg-charcoal">
                    15+ (event)
                  </option>
                </select>
              </label>
              <label className="relative block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Date</span>
                <FaRegCalendarAlt className={iconCls} aria-hidden />
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={set("date")}
                  className={`${inputCls} [color-scheme:dark]`}
                  min={new Date().toISOString().split("T")[0]}
                />
              </label>
              <label className="relative block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Time</span>
                <FaClock className={iconCls} aria-hidden />
                <input
                  required
                  type="time"
                  value={form.time}
                  onChange={set("time")}
                  className={`${inputCls} [color-scheme:dark]`}
                  min="17:00"
                  max="23:59"
                />
              </label>
            </div>

            <label className="relative mt-4 block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Special Request</span>
              <FaCommentDots className="pointer-events-none absolute left-4 top-[42px] text-silver/60" aria-hidden />
              <textarea
                value={form.note}
                onChange={set("note")}
                placeholder="Birthday? Window seat? Family table? Let us know…"
                rows={3}
                className={`${inputCls} resize-none`}
              />
            </label>

            <button type="submit" className="btn-primary mt-6 w-full">
              <FaCalendarCheck className="h-4 w-4" aria-hidden />
              Reserve Table
            </button>
            <p className="mt-3 text-center text-xs text-silver">
              Free reservation · Call {site.phone} for instant booking
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
