"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaMapMarkedAlt,
} from "react-icons/fa";
import { site } from "../data/site";
import { useApp } from "./AppProvider";
import SectionHeading from "./SectionHeading";

const socials = [
  { icon: <FaFacebookF aria-hidden />, href: "https://facebook.com", label: "Facebook", bg: "#1877F2" },
  { icon: <FaInstagram aria-hidden />, href: "https://instagram.com", label: "Instagram", bg: "#E4405F" },
  { icon: <FaTiktok aria-hidden />, href: "https://tiktok.com", label: "TikTok", bg: "#000000" },
  { icon: <FaWhatsapp aria-hidden />, href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", bg: "#25D366" },
  { icon: <FaMapMarkedAlt aria-hidden />, href: site.mapsShare, label: "Google Maps", bg: "#4285F4" },
];

const inputCls =
  "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-sm text-white placeholder:text-silver/50 outline-none transition-colors focus:border-accent focus:bg-white/[0.07]";

export default function Contact() {
  const { toast } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    toast(`Thanks ${form.name || "there"}! Your message has been sent. We'll get back to you soon.`, "success");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="container-px">
        <SectionHeading
          eyebrow="Contact Us"
          title="We'd Love to Hear From You"
          subtitle="Questions, feedback or just want to say salaam? Drop us a line."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Info */}
          <div data-aos="fade-right" className="flex flex-col gap-5 lg:col-span-2">
            <div className="glass rounded-3xl p-6">
              <h3 className="mb-5 font-display text-lg font-bold text-white">Get in Touch</h3>
              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <FaPhoneAlt className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-white">{site.phone}</p>
                    <p className="text-xs text-silver">Call or WhatsApp</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-white">C8FM+246, Jamia Islamia Road</p>
                    <p className="text-xs text-silver">Rahim Yar Khan, Pakistan</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <FaClock className="h-4 w-4" aria-hidden />
                  </span>
                  <div>
                    <p className="font-semibold text-white">Open Daily</p>
                    <p className="text-xs text-silver">5:00 PM – 1:00 AM</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass rounded-3xl p-6">
              <h3 className="mb-4 font-display text-lg font-bold text-white">Follow Us</h3>
              <div className="flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 text-silver transition-all duration-300 hover:-translate-y-1 hover:text-white"
                    style={{ boxShadow: "none" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = s.bg;
                      (e.currentTarget as HTMLElement).style.borderColor = s.bg;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = "";
                      (e.currentTarget as HTMLElement).style.borderColor = "";
                    }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            data-aos="fade-left"
            data-aos-delay="150"
            onSubmit={onSubmit}
            className="glass rounded-3xl p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Name</span>
                <input
                  required
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={inputCls}
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={inputCls}
                  autoComplete="email"
                />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Phone</span>
              <input
                type="tel"
                value={form.phone}
                onChange={set("phone")}
                placeholder="+92 3xx xxxxxxx"
                className={inputCls}
                autoComplete="tel"
              />
            </label>
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-silver">Message</span>
              <textarea
                required
                value={form.message}
                onChange={set("message")}
                placeholder="Tell us what's on your mind…"
                rows={5}
                className={`${inputCls} resize-none`}
              />
            </label>
            <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
              <FaPaperPlane className="h-4 w-4" aria-hidden />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
