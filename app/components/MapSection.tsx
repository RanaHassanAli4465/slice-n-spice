"use client";

import {
  FaDirections,
  FaPhoneAlt,
  FaShareAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { site } from "../data/site";
import { useApp } from "./AppProvider";

export default function MapSection() {
  const { toast } = useApp();
  return (
    <section id="location" className="relative overflow-hidden">
      <div className="relative h-[600px] w-full sm:h-[520px]">
        <iframe
          src={site.mapsEmbed}
          title="Slice n' Spice interactive map"
          className="absolute inset-0 h-full w-full border-0 grayscale-[30%] transition-all duration-500 hover:grayscale-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />

        {/* Overlay card */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
          <div
            data-aos="zoom-in"
            className="glass w-full max-w-lg rounded-3xl p-7 shadow-2xl shadow-black/50 sm:p-8"
          >
            <span className="mb-4 inline-block rounded-full border border-accent/30 bg-accent-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Find Us
            </span>
            <h2 className="font-display text-3xl font-bold text-white">
              Visit <span className="text-gradient">Slice n&apos; Spice</span>
            </h2>
            <address className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-silver not-italic">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
              </span>
              <span>
                C8FM+246
                <br />
                Jamia Islamia Road
                <br />
                Rahim Yar Khan, Pakistan
              </span>
            </address>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <a
                href={site.mapsDirections}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full"
              >
                <FaDirections className="h-4 w-4" aria-hidden />
                Directions
              </a>
              <a href={`tel:${site.phoneHref}`} className="btn-ghost w-full">
                <FaPhoneAlt className="h-4 w-4" aria-hidden />
                Call Now
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(site.mapsShare);
                    toast("Location link copied!", "info");
                  } catch {
                    window.open(site.mapsShare, "_blank", "noopener");
                  }
                }}
                className="btn-ghost w-full"
              >
                <FaShareAlt className="h-4 w-4" aria-hidden />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
