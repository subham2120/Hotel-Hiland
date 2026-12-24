import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[480px] items-center overflow-hidden bg-primary md:min-h-[540px]">

      {/* Hotel Background Image - niche ka poora part dikhega, upar se cut hoga */}
      <Image
        src="/images/hotel-hiland-hero.webp.png"
        alt="Hotel Hiland exterior and reception"
        fill
        priority
        sizes="100vw"
        className="object-cover object-bottom origin-bottom scale-110"
      />

      {/* Smooth Left-to-Right Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/15" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 lg:px-8">
        <div className="max-w-2xl">

          {/* Location Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3.5 py-1 backdrop-blur-sm">
            <MapPin size={13} className="text-accent" />
            <span className="text-xs font-medium tracking-wide text-white/95">
              Opp. Ruby Hospital, Kolkata
            </span>
          </div>

          <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#E2C18C]">
            Welcome to Hotel Hiland
          </p>

          <h1 className="font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Comfort, Elegance
            <br />
            &amp; Hospitality
          </h1>

          <p className="mt-4 max-w-lg font-sans text-sm leading-6 text-white/85 sm:text-base">
            Experience a welcoming stay with comfortable accommodation and warm
            hospitality at Hotel Hiland.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href="/rooms"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              <span>Explore Rooms</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/75 bg-white/10 px-6 py-3 font-sans text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-white/85">
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ 24/7 Front Desk
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ Prime Kolkata Location
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ Clean &amp; Cozy Rooms
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
