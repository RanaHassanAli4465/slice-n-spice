"use client";

import { useState } from "react";
import Image from "next/image";
import { FaPlus, FaStar } from "react-icons/fa";
import { menuCategories } from "../data/site";
import { useApp } from "./AppProvider";
import SectionHeading from "./SectionHeading";

export default function MenuSection() {
  const [active, setActive] = useState(menuCategories[0].id);
  const { addToCart } = useApp();

  const category = menuCategories.find((c) => c.id === active)!;
  const popular = menuCategories.flatMap((c) =>
    c.items.filter((i) => i.popular)
  );

  return (
    <section id="menu" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="container-px">
        <SectionHeading
          eyebrow="Our Menu"
          title="Crafted to Crave"
          subtitle="From smoky BBQ to sweet treats — every dish made fresh, every evening."
        />

        {/* Category chips */}
        <div
          data-aos="fade-up"
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mb-10 flex gap-3 overflow-x-auto pb-2"
        >
          {menuCategories.map((c) => {
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(c.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-accent to-orange-600 text-ink shadow-lg shadow-accent/40"
                    : "glass text-silver hover:border-accent/40 hover:text-white"
                }`}
              >
                <span className="mr-2">{c.icon}</span>
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Items */}
        <div
          key={active}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {category.items.map((item, i) => (
            <article
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={i * 70}
              className="card-lift glass group flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={800}
                  height={520}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                {item.tag && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                    {item.tag}
                  </span>
                )}
                {item.popular && (
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-semibold text-accent backdrop-blur">
                    <FaStar className="h-3 w-3" aria-hidden /> Popular
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-silver">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="font-display text-xl font-bold text-accent">
                    Rs {item.price.toLocaleString()}
                  </p>
                  <button
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                      })
                    }
                    aria-label={`Add ${item.name} to cart`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-orange-600 text-ink shadow-lg shadow-accent/40 transition-all duration-300 hover:scale-110 hover:shadow-accent/60"
                  >
                    <FaPlus className="h-4 w-4" aria-hidden />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Popular strip */}
        <div className="mt-14" data-aos="fade-up">
          <div className="mb-6 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-xl">
              ⭐
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Guest Favourites
              </h3>
              <p className="text-sm text-silver">Loved by everyone, every night.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {popular.map((item) => (
              <button
                key={item.id}
                onClick={() => setActive(menuCategories.find((c) => c.items.some((i) => i.id === item.id))!.id)}
                className="glass flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-medium text-white transition-all duration-300 hover:border-accent/50 hover:bg-accent/10"
              >
                <Image
                  src={item.image}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full object-cover"
                />
                {item.name}
                <span className="text-xs text-accent">
                  Rs {item.price.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
