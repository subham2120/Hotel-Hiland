import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight, Clock, MapPin, Sparkles } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#084C2B] text-white">
      {/* Subtle Ambient Gold & Emerald Glow */}
      <div className="pointer-events-none absolute -top-28 right-1/4 h-80 w-80 rounded-full bg-[#B8955A]/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(11,110,61,0.55),transparent_68%)]" />

      {/* Main Split Content (GalleryHero height match) */}
      <div className="relative mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: Text Content */}
          <div className="text-center lg:col-span-7 lg:text-left">
            {/* Breadcrumb */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-sans text-xs text-white/85 backdrop-blur-sm">
              <Link href="/" className="transition-colors hover:text-[#E2C18C]">
                Home
              </Link>
              <ChevronRight size={13} className="text-[#B8955A]" />
              <span className="font-semibold text-[#E2C18C]">About Us</span>
            </div>

            {/* Eyebrow */}
            <div className="mb-2.5 flex items-center justify-center gap-3 lg:justify-start">
              <span className="h-[1px] w-7 bg-[#B8955A]/80" />
              <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#E2C18C]">
                Welcome to Hotel Hiland
              </p>
            </div>

            {/* Heading */}
            <h1 className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Comfort, Care &amp;{" "}
              <span className="italic text-[#E2C18C]">Warm Hospitality</span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-7 text-white/80 sm:text-base lg:mx-0">
              Discover a welcoming stay where comfort meets thoughtful
              hospitality. At Hotel Hiland, we aim to make every guest feel
              relaxed, cared for, and right at home.
            </p>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap justify-center gap-3.5 lg:justify-start">
              <Link
                href="/rooms"
                className="group inline-flex items-center gap-2 rounded-full bg-[#B8955A] px-6 py-2.5 font-sans text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#084C2B] sm:text-sm"
              >
                <span>Explore Rooms</span>
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-2.5 font-sans text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-[#084C2B] sm:text-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* RIGHT: Framed Hotel Image */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            {/* Decorative Gold Offset Border */}
            <div className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-full w-full rounded-2xl border-2 border-[#B8955A]/45 sm:block" />

            <div className="group relative aspect-[16/10] max-h-[320px] w-full overflow-hidden rounded-2xl border border-white/15 bg-black/20 shadow-2xl">
              <Image
                src="/images/about-hotel.png"
                alt="Hotel Hiland interior and hospitality"
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Bottom Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              {/* Floating Caption Badge */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border border-white/20 bg-black/45 px-3.5 py-2 text-white backdrop-blur-md">
                <div>
                  <p className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-[#E2C18C]">
                    Hotel Hiland
                  </p>
                  <p className="font-sans text-xs font-medium text-white/95">
                    Opp. Ruby Hospital, Kolkata
                  </p>
                </div>
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B8955A]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Compact Highlights Strip */}
      <div className="relative border-t border-white/10 bg-black/20 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <Clock size={14} className="shrink-0 text-[#E2C18C]" />
            <span>24/7 Front Desk Service</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <MapPin size={14} className="shrink-0 text-[#E2C18C]" />
            <span>Opp. Ruby Hospital, Kolkata</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <Sparkles size={14} className="shrink-0 text-[#E2C18C]" />
            <span>Clean &amp; Peaceful Stay</span>
          </div>
        </div>
      </div>
    </section>
  );
}
