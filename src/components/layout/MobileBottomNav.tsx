"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BedDouble, Images, Info, PhoneCall } from "lucide-react";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "Rooms", href: "/rooms", icon: BedDouble },
  { label: "Gallery", href: "/gallery", icon: Images },
  { label: "About", href: "/about", icon: Info },
  { label: "Contact", href: "/contact", icon: PhoneCall },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  // Admin pages par hide rakhne ke liye
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E4E1D8] bg-white/95 pb-safe backdrop-blur-md md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                isActive ? "text-[#084C2B]" : "text-muted hover:text-[#084C2B]"
              }`}
            >
              {/* Active Top Gold Indicator */}
              {isActive && (
                <span className="absolute top-0 h-[2.5px] w-8 rounded-b-full bg-[#B8955A]" />
              )}

              <Icon
                size={19}
                strokeWidth={isActive ? 2.2 : 1.7}
                className={isActive ? "text-[#084C2B]" : "text-muted"}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
