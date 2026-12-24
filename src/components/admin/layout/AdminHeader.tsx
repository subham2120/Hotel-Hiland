"use client";

import { usePathname } from "next/navigation";
import {
  Search,
  Bell,
  ChevronRight,
  Menu,
} from "lucide-react";

const pageNames: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/home": "Home Page Management",
  "/admin/rooms": "Rooms Management",
  "/admin/gallery": "Gallery Management",
  "/admin/reviews": "Reviews Management",
  "/admin/faqs": "FAQ Management",
  "/admin/location": "Location Management",
  "/admin/policies": "Policies Management",
  "/admin/bookings": "Bookings",
  "/admin/customers": "Customers",
  "/admin/enquiries": "Contact Enquiries",
  "/admin/settings": "Settings",
};

function getPageName(pathname: string) {
  if (pageNames[pathname]) return pageNames[pathname];
  const matchedKey = Object.keys(pageNames)
    .filter((key) => key !== "/admin")
    .find((key) => pathname.startsWith(`${key}/`));
  return matchedKey ? pageNames[matchedKey] : "Admin Panel";
}

export default function AdminHeader() {
  const pathname = usePathname();
  const currentPage = getPageName(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#E4E1D8] bg-white/95 px-5 backdrop-blur-md lg:px-8">

      {/* Left Side */}
      <div className="flex items-center gap-3.5">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E1D8] text-[#68736B] transition-colors hover:border-[#B8955A] hover:text-[#084C2B] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <div>
          <div className="flex items-center gap-1.5 font-sans text-[11px] font-medium text-[#68736B]">
            <span>Admin</span>
            <ChevronRight size={12} className="text-[#B8955A]" />
            <span className="font-semibold text-[#0B6E3D]">{currentPage}</span>
          </div>

          <h1 className="font-heading text-2xl font-semibold leading-tight text-[#084C2B]">
            {currentPage}
          </h1>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Search Pill */}
        <div className="hidden items-center gap-2 rounded-full border border-[#E4E1D8] bg-[#F7F5EF] px-4 py-2 transition-colors focus-within:border-[#B8955A] md:flex">
          <Search size={15} className="shrink-0 text-[#68736B]" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-40 bg-transparent font-sans text-xs text-[#202923] outline-none placeholder:text-[#68736B] lg:w-52"
          />

          <kbd className="rounded border border-[#E4E1D8] bg-white px-1.5 py-0.5 font-sans text-[10px] font-medium text-[#68736B]">
            ⌘K
          </kbd>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E4E1D8] bg-[#F7F5EF] text-[#68736B] transition-colors hover:border-[#B8955A] hover:bg-white hover:text-[#084C2B]"
        >
          <Bell size={18} strokeWidth={1.8} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[#B8955A] ring-2 ring-white" />
        </button>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 border-l border-[#E4E1D8] pl-3.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#084C2B] font-heading text-lg font-semibold text-[#E2C18C] ring-2 ring-[#B8955A]/40">
            A
          </div>

          <div className="hidden sm:block">
            <p className="font-sans text-xs font-semibold text-[#084C2B]">
              Administrator
            </p>
            <p className="font-sans text-[11px] text-[#68736B]">
              Hotel Hiland
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}
