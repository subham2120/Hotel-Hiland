import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function GalleryHero() {
  return (
   <section className="relative overflow-hidden bg-[#084C2B] px-6 py-12 text-center md:py-16">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#B8955A]/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(11,110,61,0.45),transparent_70%)]" />

      <div className="relative mx-auto max-w-3xl">
        {/* Breadcrumb */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-sans text-xs text-white/80 backdrop-blur-sm">
          <Link href="/" className="transition-colors hover:text-[#E2C18C]">
            Home
          </Link>
          <ChevronRight size={13} className="text-[#B8955A]" />
          <span className="font-semibold text-[#E2C18C]">Gallery</span>
        </div>

        <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.3em] text-[#E2C18C]">
          Explore Hotel Hiland
        </p>

        <h1 className="font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
          Our Gallery
        </h1>

        <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-7 text-white/80 sm:text-base">
          Step inside Hotel Hiland through curated photographs of our rooms,
          interiors, and welcoming hospitality spaces.
        </p>

        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#B8955A]" />
      </div>
    </section>
  );
}
