import Image from "next/image";
import { FaLeaf } from "react-icons/fa";
import { aboutFeatures } from "../data/site";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-accent/10 blur-[140px]"
      />
      <div className="container-px">
        <SectionHeading
          eyebrow="About Us"
          title="More Than Just a Meal"
          subtitle="From sizzling BBQ to soul-warming chai, Slice n' Spice is where Rahim Yar Khan gathers."
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Image collage */}
          <div data-aos="fade-right" className="relative">
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=75&auto=format&fit=crop"
                alt="Smoky BBQ at Slice n' Spice"
                width={900}
                height={1100}
                className="aspect-[4/5] w-full rounded-3xl object-cover"
              />
              <div className="mt-10 flex flex-col gap-4">
                <Image
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=75&auto=format&fit=crop"
                  alt="Fresh burger"
                  width={900}
                  height={700}
                  className="aspect-square w-full rounded-3xl object-cover"
                />
                <Image
                  src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=900&q=75&auto=format&fit=crop"
                  alt="Traditional chai"
                  width={900}
                  height={700}
                  className="aspect-square w-full rounded-3xl object-cover"
                />
              </div>
            </div>
            <div className="glass absolute -bottom-6 left-1/2 flex w-max -translate-x-1/2 items-center gap-3 rounded-2xl px-5 py-3 shadow-2xl">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xl">
                🌶️
              </span>
              <div>
                <p className="font-display text-lg font-bold text-white">Since 2021</p>
                <p className="text-xs text-silver">Serving the city with love</p>
              </div>
            </div>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {aboutFeatures.map((f, i) => (
              <div
                key={f.title}
                data-aos="fade-up"
                data-aos-delay={i * 50}
                className="card-lift glass flex items-start gap-4 rounded-3xl p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-2xl">
                  {f.icon}
                </span>
                <div>
                  <p className="font-semibold text-white">{f.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-silver">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-silver"
        >
          <FaLeaf className="text-emerald-400" aria-hidden />
          <span>
            100% fresh ingredients · hygienic kitchen · made with passion
          </span>
        </div>
      </div>
    </section>
  );
}
