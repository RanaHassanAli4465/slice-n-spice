"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { FaTimes, FaChevronLeft, FaChevronRight, FaPlay, FaExpand } from "react-icons/fa";
import { galleryCats, galleryImages } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      cat === "All"
        ? galleryImages
        : galleryImages.filter((g) => g.cat === cat),
    [cat]
  );

  const close = useCallback(() => setLightbox(null), []);

  const navigate = useCallback((dir: 1 | -1) => {
    setLightbox((cur) =>
      cur === null ? null : (cur + dir + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") navigate(1);
      if (e.key === "ArrowLeft") navigate(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, close, navigate]);

  return (
    <section
      id="gallery"
      className="border-y border-white/5 bg-charcoal/40 py-20 sm:py-24"
    >
      <div className="container-px">
        <SectionHeading
          eyebrow="Gallery"
          title="A Feast for the Eyes"
          subtitle="Explore the vibe, the food and the moments at Slice n' Spice."
        />

        {/* Filters */}
        <div
          data-aos="fade-up"
          role="tablist"
          aria-label="Gallery filters"
          className="no-scrollbar mb-10 flex gap-2.5 overflow-x-auto pb-2"
        >
          {galleryCats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c);
                setLightbox(null);
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                cat === c
                  ? "bg-accent text-ink shadow-lg shadow-accent/40"
                  : "glass text-silver hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {filtered.map((img, i) => (
            <figure
              key={`${img.src}-${i}`}
              data-aos="fade-up"
              data-aos-delay={(i % 4) * 60}
              className="card-lift group relative cursor-zoom-in break-inside-avoid overflow-hidden rounded-3xl"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={img.tall ? 800 : 520}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                  img.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <figcaption className="text-sm font-semibold text-white">
                  {img.alt}
                </figcaption>
                {img.video ? (
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Play video: ${img.alt}`}
                    onClick={() => setLightbox(i)}
                    onKeyDown={(e) => e.key === "Enter" && setLightbox(i)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink shadow-lg"
                  >
                    <FaPlay className="ml-0.5 h-4 w-4" aria-hidden />
                  </span>
                ) : (
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`View larger: ${img.alt}`}
                    onClick={() => setLightbox(i)}
                    onKeyDown={(e) => e.key === "Enter" && setLightbox(i)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink shadow-lg"
                  >
                    <FaExpand className="h-4 w-4" aria-hidden />
                  </span>
                )}
              </div>
              {img.video && (
                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/60 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                    <FaPlay className="ml-1 h-5 w-5 text-accent" aria-hidden />
                  </span>
                </span>
              )}
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={filtered[lightbox].alt}
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-accent hover:text-ink"
          >
            <FaTimes className="h-5 w-5" aria-hidden />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-accent hover:text-ink sm:left-6"
          >
            <FaChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(1);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-accent hover:text-ink sm:right-6"
          >
            <FaChevronRight className="h-5 w-5" aria-hidden />
          </button>
          <figure
            className="max-h-[85vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1200}
              height={filtered[lightbox].tall ? 1500 : 900}
              className="max-h-[80vh] w-auto rounded-2xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-silver">
              {filtered[lightbox].alt} · {filtered[lightbox].cat}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
