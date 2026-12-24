import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function BookingCTA() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-12 md:py-14 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#E2C18C]/30 bg-primary px-6 py-12 text-center shadow-lg md:py-14">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#E2C18C]/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.28em] text-[#E2C18C]">
            Your Stay Awaits
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[42px]">
            Make Your Stay
            <br />
            A Memorable Experience
          </h2>

          <div className="mx-auto mt-3.5 h-[2px] w-16 rounded-full bg-[#E2C18C]" />

          <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-6 text-white/80 sm:text-base">
            Located opposite Ruby Hospital in Kolkata. Reach out to us directly
            for room availability and best rates.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/rooms"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-sans text-sm font-semibold text-primary shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E2C18C]"
            >
              <span>Explore Rooms</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/70 bg-white/10 px-7 py-3 font-sans text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>

            <a
              href="tel:+919903242407"
              className="inline-flex items-center gap-2 rounded-full border border-[#E2C18C]/50 px-6 py-3 font-sans text-sm font-semibold text-[#E2C18C] transition-colors hover:border-[#E2C18C] hover:bg-[#E2C18C] hover:text-primary"
            >
              <Phone size={15} />
              <span>99032 42407</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle gold divider line before footer */}
      <div className="mx-auto mt-10 h-px max-w-7xl bg-gradient-to-r from-transparent via-[#E2C18C]/50 to-transparent" />
    </section>
  );
}
