"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp, FaPhoneAlt, FaArrowUp, FaCalendarCheck } from "react-icons/fa";
import { site } from "../data/site";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  const [showReserve, setShowReserve] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 700);
      setShowReserve(y > 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
          "Hi Slice n' Spice! I'd like to place an order / reserve a table."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="pulse-ring fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/40 transition-transform duration-300 hover:scale-110 sm:bottom-28 sm:right-6"
      >
        <FaWhatsapp className="h-6 w-6" aria-hidden />
      </a>

      {/* Call */}
      <a
        href={`tel:${site.phoneHref}`}
        aria-label="Call Slice n' Spice"
        className="fixed bottom-6 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-ink shadow-xl shadow-accent/40 transition-transform duration-300 hover:scale-110 sm:bottom-6 sm:right-6"
      >
        <FaPhoneAlt className="h-5 w-5" aria-hidden />
      </a>

      {/* Sticky reservation button (mobile bottom center) */}
      <button
        onClick={() => scrollTo("#reservation")}
        className={`fixed bottom-4 left-1/2 z-50 -translate-x-1/2 items-center gap-2 rounded-full bg-gradient-to-r from-accent to-orange-600 px-6 py-3 text-sm font-bold text-ink shadow-2xl shadow-accent/50 transition-all duration-500 sm:hidden ${
          showReserve ? "flex" : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <FaCalendarCheck className="h-4 w-4" aria-hidden />
        Reserve Table
      </button>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 left-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-charcoal/80 text-silver backdrop-blur transition-all duration-500 hover:border-accent hover:text-accent sm:left-6 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-16 opacity-0"
        }`}
      >
        <FaArrowUp className="h-4 w-4" aria-hidden />
      </button>
    </>
  );
}
