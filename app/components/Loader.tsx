"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 900);
    const kill = window.setTimeout(() => setGone(true), 2000);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(kill);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink transition-all duration-700 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border-2 border-accent/30" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-accent" />
        <span className="text-3xl">🍜</span>
      </div>
      <p className="animate-shimmer mt-6 font-display text-2xl font-bold tracking-wide">
        Slice n&apos; Spice
      </p>
      <p className="mt-2 text-xs tracking-[0.3em] text-silver uppercase">
        Loading…
      </p>
    </div>
  );
}
