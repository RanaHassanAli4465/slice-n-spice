"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  FaSearch,
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaCalendarCheck,
  FaTrashAlt,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import { useApp } from "./AppProvider";
import { menuCategories, navLinks } from "../data/site";

function scrollToId(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("#home");
  const { cart, cartCount, cartTotal, changeQty, removeFromCart, clearCart } =
    useApp();

  const allItems = useMemo(
    () => menuCategories.flatMap((c) => c.items),
    []
  );
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allItems
      .filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, allItems]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const ids = navLinks.map((l) => l.href);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.querySelector(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open || searchOpen || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen, cartOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    setSearchOpen(false);
    window.setTimeout(() => scrollToId(id), 80);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-ink/85 shadow-2xl shadow-black/40 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <nav className="container-px flex h-16 items-center justify-between sm:h-20" aria-label="Main">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("#home");
            }}
            className="group flex items-center gap-2.5"
            aria-label="Slice n' Spice — home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-orange-700 text-lg text-ink shadow-lg shadow-accent/40 transition-transform duration-300 group-hover:rotate-12">
              🔥
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              Slice<span className="text-accent"> n&apos;</span>Spice
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(l.href);
                  }}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === l.href
                      ? "text-accent"
                      : "text-silver hover:text-white"
                  }`}
                >
                  {l.label}
                  {active === l.href && (
                    <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-silver transition-colors hover:border-accent hover:text-accent"
            >
              <FaSearch className="h-4 w-4" aria-hidden />
            </button>

            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-silver transition-colors hover:border-accent hover:text-accent"
            >
              <FaShoppingCart className="h-4 w-4" aria-hidden />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-ink">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => go("#reservation")}
              className="btn-primary hidden !px-5 !py-2.5 md:inline-flex"
            >
              <FaCalendarCheck className="h-4 w-4" aria-hidden />
              Reserve Table
            </button>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-colors hover:border-accent lg:hidden"
            >
              {open ? (
                <FaTimes className="h-4 w-4" aria-hidden />
              ) : (
                <FaBars className="h-4 w-4" aria-hidden />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          className={`grid overflow-hidden border-white/10 bg-ink/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
            open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <ul className="container-px flex flex-col gap-1 py-4">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.href);
                    }}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      active === l.href
                        ? "bg-accent-soft text-accent"
                        : "text-silver hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2">
                <button onClick={() => go("#reservation")} className="btn-primary w-full">
                  <FaCalendarCheck className="h-4 w-4" aria-hidden />
                  Reserve Table
                </button>
              </li>
            </ul>
          </div>
        </div>
      </header>

      {/* Search modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/80 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="glass w-full max-w-xl rounded-3xl p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Search menu"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <FaSearch className="h-4 w-4 text-accent" aria-hidden />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search burgers, BBQ, chai…"
                className="w-full bg-transparent text-white outline-none placeholder:text-silver/60"
                aria-label="Search menu items"
              />
              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-silver transition-colors hover:text-white"
              >
                <FaTimes className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="mt-4 max-h-[50vh] overflow-y-auto">
              {query && results.length === 0 && (
                <p className="py-6 text-center text-sm text-silver">
                  No dishes found for “{query}”.
                </p>
              )}
              {!query && (
                <p className="py-6 text-center text-sm text-silver">
                  Type to search our delicious menu.
                </p>
              )}
              <ul className="space-y-2">
                {results.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        setSearchOpen(false);
                        go("#menu");
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-white/5"
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover"
                      />
                      <span className="flex-1">
                        <span className="block text-sm font-semibold text-white">
                          {item.name}
                        </span>
                        <span className="block text-xs text-silver">
                          Rs {item.price.toLocaleString()}
                        </span>
                      </span>
                      <span className="text-accent">→</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Cart drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-charcoal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h3 className="font-display text-xl font-bold text-white">
                Your Cart
              </h3>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="flex h-9 w-9 items-center justify-center rounded-full text-silver transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaTimes className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <span className="text-5xl">🛒</span>
                  <p className="text-sm text-silver">Your cart is empty.</p>
                  <button onClick={() => go("#menu")} className="btn-primary mt-2">
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
                    >
                      <Image
                        src={item.image}
                        alt=""
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="text-xs text-accent">
                          Rs {item.price.toLocaleString()}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            onClick={() => changeQty(item.id, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-silver hover:text-accent"
                          >
                            <FaMinus className="h-2.5 w-2.5" aria-hidden />
                          </button>
                          <span className="w-6 text-center text-sm text-white">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => changeQty(item.id, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-silver hover:text-accent"
                          >
                            <FaPlus className="h-2.5 w-2.5" aria-hidden />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-silver/60 transition-colors hover:text-red-400"
                      >
                        <FaTrashAlt className="h-4 w-4" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-white/10 px-6 py-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-silver">Total</span>
                  <span className="font-display text-2xl font-bold text-accent">
                    Rs {cartTotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={clearCart}
                    className="btn-ghost flex-1 !py-3"
                  >
                    Clear
                  </button>
                  <button
                    onClick={() => {
                      setCartOpen(false);
                      window.setTimeout(() => go("#reservation"), 100);
                    }}
                    className="btn-primary flex-1 !py-3"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
