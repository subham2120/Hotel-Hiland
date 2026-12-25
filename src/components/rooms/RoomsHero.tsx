import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";

export default function RoomsHero() {
  return (
    <section className="relative overflow-hidden bg-[#084C2B] text-white">
      {/* Subtle Ambient Gold & Emerald Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#B8955A]/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(11,110,61,0.5),transparent_70%)]" />

      {/* Main Content (GalleryHero height match) */}
      <div className="relative mx-auto max-w-3xl px-6 py-12 text-center md:py-16 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-sans text-xs text-white/85 backdrop-blur-sm">
          <Link href="/" className="transition-colors hover:text-[#E2C18C]">
            Home
          </Link>
          <ChevronRight size={13} className="text-[#B8955A]" />
          <span className="font-semibold text-[#E2C18C]">Rooms</span>
        </div>

        {/* Eyebrow with flanking gold lines */}
        <div className="mb-2.5 flex items-center justify-center gap-3">
          <span className="h-[1px] w-7 bg-[#B8955A]/70" />
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#E2C18C]">
            Stay With Comfort
          </p>
          <span className="h-[1px] w-7 bg-[#B8955A]/70" />
        </div>

        {/* Heading */}
        <h1 className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">
          Rooms &amp;{" "}
          <span className="italic text-[#E2C18C]">Accommodation</span>
        </h1>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-7 text-white/80 sm:text-base">
          Explore our rooms and find a comfortable, peaceful space for your stay
          at Hotel Hiland.
        </p>

        {/* Action Button */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#B8955A] px-6 py-2.5 font-sans text-xs font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#084C2B] sm:text-sm"
          >
            <span>Enquire About Rooms</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* Bottom Compact Highlights Strip */}
      <div className="relative border-t border-white/10 bg-black/20 backdrop-blur-md">
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <BedDouble size={15} className="shrink-0 text-[#E2C18C]" />
            <span>Clean &amp; Comfortable Rooms</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <Clock size={14} className="shrink-0 text-[#E2C18C]" />
            <span>24/7 Front Desk Service</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <MapPin size={14} className="shrink-0 text-[#E2C18C]" />
            <span>Opp. Ruby Hospital, Kolkata</span>
          </div>
        </div>
      </div>
    </section>
  );
}
