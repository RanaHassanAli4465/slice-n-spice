import {
  FaStar,
  FaUtensils,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaDirections,
  FaCheckCircle,
} from "react-icons/fa";
import { site } from "../data/site";
import SectionHeading from "./SectionHeading";

const infoRows = [
  {
    icon: <FaUtensils className="h-4 w-4" aria-hidden />,
    label: "Category",
    value: "Restaurant",
  },
  {
    icon: <FaStar className="h-4 w-4 text-accent" aria-hidden />,
    label: "Rating",
    value: "4.8 / 5",
  },
  {
    icon: <FaCheckCircle className="h-4 w-4 text-emerald-400" aria-hidden />,
    label: "Reviews",
    value: "20 Reviews",
  },
  {
    icon: <FaUtensils className="h-4 w-4 text-emerald-400" aria-hidden />,
    label: "Dining",
    value: "Dine-In Available",
  },
];

export default function InfoSection() {
  return (
    <section id="info" className="container-px py-20 sm:py-24">
      <SectionHeading
        eyebrow="Restaurant Info"
        title="Everything You Need to Know"
        subtitle="Find us, reach us and plan your visit — all in one place."
      />

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Info cards */}
        <div data-aos="fade-right" className="flex flex-col gap-5 lg:col-span-2">
          <div className="glass rounded-3xl p-6">
            <h3 className="mb-5 flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="text-accent">⭐</span> {site.name}
            </h3>
            <ul className="space-y-4">
              {infoRows.map((r) => (
                <li key={r.label} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3 text-sm text-silver">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-accent">
                      {r.icon}
                    </span>
                    {r.label}
                  </span>
                  <span className="text-right text-sm font-semibold text-white">
                    {r.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="mb-4 font-display text-lg font-bold text-white">
              Address
            </h3>
            <address className="flex items-start gap-3 not-italic">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
              </span>
              <div className="text-sm leading-relaxed text-silver">
                {site.addressLines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </div>
            </address>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="mb-4 font-display text-lg font-bold text-white">
              Contact & Hours
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <FaPhoneAlt className="h-4 w-4" aria-hidden />
                </span>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="font-semibold text-white transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <FaClock className="h-4 w-4" aria-hidden />
                </span>
                <div>
                  <p className="font-semibold text-white">Currently Closed</p>
                  <p className="text-xs text-accent">Opens at 5:00 PM daily</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Map */}
        <div
          data-aos="fade-left"
          data-aos-delay="150"
          className="glass relative overflow-hidden rounded-3xl p-2 lg:col-span-3"
        >
          <iframe
            src={site.mapsEmbed}
            title="Slice n' Spice location on Google Maps"
            className="h-[420px] w-full rounded-[20px] border-0 lg:h-full lg:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="pointer-events-none absolute inset-x-2 bottom-2 rounded-2xl bg-black/60 p-4 backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink">
                <FaMapMarkerAlt className="h-4 w-4" aria-hidden />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{site.name}</p>
                <p className="text-xs text-silver">
                  C8FM+246, Jamia Islamia Road, Rahim Yar Khan
                </p>
              </div>
            </div>
            <a
              href={site.mapsDirections}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-3 w-full sm:mt-0 sm:w-auto"
            >
              <FaDirections className="h-4 w-4" aria-hidden />
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
