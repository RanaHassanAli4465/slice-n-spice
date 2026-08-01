"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaArrowUp,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaMapMarkedAlt,
  FaHeart,
} from "react-icons/fa";
import { navLinks, site } from "../data/site";
import { useApp } from "./AppProvider";

const socials = [
  { icon: <FaFacebookF aria-hidden />, href: "https://facebook.com", label: "Facebook", bg: "#1877F2" },
  { icon: <FaInstagram aria-hidden />, href: "https://instagram.com", label: "Instagram", bg: "#E4405F" },
  { icon: <FaTiktok aria-hidden />, href: "https://tiktok.com", label: "TikTok", bg: "#000000" },
  { icon: <FaWhatsapp aria-hidden />, href: `https://wa.me/${site.whatsapp}`, label: "WhatsApp", bg: "#25D366" },
  { icon: <FaMapMarkedAlt aria-hidden />, href: site.mapsShare, label: "Google Maps", bg: "#4285F4" },
];

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-silver/50 outline-none transition-colors focus:border-accent";

export default function Footer() {
  const { toast } = useApp();
  const [email, setEmail] = useState("");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    toast("Thanks for subscribing! Updates coming your way.", "success");
    setEmail("");
  };

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-charcoal/60">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[50rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]"
      />

      <div className="container-px relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-700 text-xl text-ink shadow-lg shadow-accent/40">
              🔥
            </span>
            <span className="font-display text-xl font-bold text-white">
              Slice<span className="text-accent"> n&apos;</span>Spice
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-silver">
            Premium BBQ, fresh burgers and the city&apos;s favourite chai. Where
            Rahim Yar Khan comes to gather, relax and eat well.
          </p>
          <div className="mt-5 flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-silver transition-all duration-300 hover:-translate-y-1 hover:text-white"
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

        {/* Quick links */}
        <nav aria-label="Footer quick links">
          <h3 className="mb-4 font-display text-lg font-bold text-white">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            {[...navLinks, { label: "Reserve Table", href: "#reservation" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className="inline-flex items-center gap-2 text-silver transition-colors hover:translate-x-1 hover:text-accent"
                >
                  <span aria-hidden className="text-accent">
                    →
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Hours */}
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-white">Opening Hours</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FaClock className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-white">Open Daily</p>
                <p className="text-silver">5:00 PM – 1:00 AM</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FaPhoneAlt className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-white">{site.phone}</p>
                <a href={`tel:${site.phoneHref}`} className="text-accent hover:underline">
                  Call now
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-white">C8FM+246, Jamia Islamia Rd</p>
                <a
                  href={site.mapsShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Open in Maps
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-white">Newsletter</h3>
          <p className="mb-4 text-sm text-silver">
            Get exclusive deals, new dishes and event invites straight to your inbox.
          </p>
          <form onSubmit={subscribe} className="flex flex-col gap-3">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={inputCls}
              autoComplete="email"
            />
            <button type="submit" className="btn-primary">
              <FaPaperPlane className="h-4 w-4" aria-hidden />
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-4 py-6 text-center text-xs text-silver sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <FaHeart className="text-accent" aria-hidden /> in Rahim Yar
            Khan
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-medium text-white transition-all hover:border-accent hover:text-accent"
          >
            <FaArrowUp className="h-3 w-3" aria-hidden />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
