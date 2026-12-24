import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function GalleryCTA() {
  return (
    <section className="border-t border-border bg-white px-6 py-14 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl border border-[#B8955A]/30 bg-[#084C2B] px-8 py-10 text-center text-white shadow-sm sm:flex-row sm:text-left">
        <div>
          <p className="font-sans text-xs font-bold uppercase tracking-[0.24em] text-[#E2C18C]">
            Plan Your Stay
          </p>
          <h3 className="mt-1 font-heading text-2xl font-semibold text-white sm:text-3xl">
            Ready to Experience Hotel Hiland?
          </h3>
          <p className="mt-1 font-sans text-xs text-white/75 sm:text-sm">
            Check our room options and book your comfortable stay in Kolkata.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
          <Link
            href="/rooms"
            className="group inline-flex items-center gap-2 rounded-full bg-[#B8955A] px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#084C2B]"
          >
            <span>Explore Rooms</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#084C2B]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
