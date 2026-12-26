"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import BookingModal from "@/components/booking/BookingModal";

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Rooms", href: "/rooms" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-surface/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Hotel Logo + Name */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5"
          >
            <Image
              src="/logo.png"
              alt="Hotel Hiland"
              width={38}
              height={38}
              priority
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            />
            <div className="flex flex-col leading-none">
              <span className="font-heading text-lg font-bold tracking-[0.06em] text-primary transition-colors group-hover:text-accent sm:text-xl">
                HOTEL HILAND
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.26em] text-accent sm:text-[9px]">
                Comfort &amp; Hospitality
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                  }`}
                >
                  {item.name}
                  {/* Active / Hover Underline */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] rounded-full bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Book Now (Desktop + Compact Mobile) */}
          <button
            type="button"
            onClick={() => setIsBookingOpen(true)}
            className="group flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent sm:px-5 sm:text-sm"
          >
            <span>Book Now</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </header>

      {isBookingOpen && (
        <BookingModal onClose={() => setIsBookingOpen(false)} />
      )}
    </>
  );
}
