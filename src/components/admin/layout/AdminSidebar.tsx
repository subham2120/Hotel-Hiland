
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

import {
  LayoutDashboard,
  Home,
  BedDouble,
  Images,
  Star,
  CircleHelp,
  MapPin,
  ShieldCheck,
  CalendarCheck,
  Users,
  Settings,
  LogOut,
  Hotel,
  ChevronRight,
  Mail,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    title: "WEBSITE MANAGEMENT",
    items: [
      { label: "Home Page", href: "/admin/home", icon: Home },
      { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
      { label: "Gallery", href: "/admin/gallery", icon: Images },
      { label: "Reviews", href: "/admin/reviews", icon: Star },
      {
        label: "Contact Messages",
        href: "/admin/contact-messages",
        icon: Mail,
      },
      { label: "FAQs", href: "/admin/faqs", icon: CircleHelp },
      { label: "Location", href: "/admin/location", icon: MapPin },
      { label: "Policies", href: "/admin/policies", icon: ShieldCheck },
    ],
  },
  {
    title: "HOTEL MANAGEMENT",
    items: [
      { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
      { label: "Customers", href: "/admin/customers", icon: Users },
    ],
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const supabase = createClient();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const isSettingsActive =
    pathname === "/admin/settings" ||
    pathname.startsWith("/admin/settings/");

  // Logout Function
  async function handleLogout() {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);
      setLogoutError("");

      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      router.replace("/admin-login");
      router.refresh();
    } catch (error) {
      setLogoutError(
        error instanceof Error
          ? error.message
          : "Unable to logout. Please try again."
      );
    } finally {
      setIsLoggingOut(false);
    }
  }

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-[256px] flex-col border-r border-white/10 bg-[#084C2B] text-white shadow-xl">

      {/* Logo */}
      <div className="flex h-[68px] shrink-0 items-center gap-3 border-b border-white/10 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#B8955A]/40 bg-[#0B6E3D] text-[#E2C18C] shadow-sm">
          <Hotel size={18} strokeWidth={1.8} />
        </div>

        <div>
          <h1 className="font-heading text-xl font-semibold leading-none tracking-wide text-white">
            HILAND
          </h1>

          <p className="mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B8955A]">
            Admin Panel
          </p>
        </div>
      </div>

      {/* Navigation with Custom Thin Dark/Gold Scrollbar */}
      <nav
        className="flex-1 space-y-4 overflow-y-auto px-3 py-3.5
        [scrollbar-width:thin]
        [scrollbar-color:rgba(184,149,90,0.35)_transparent]
        [&::-webkit-scrollbar]:w-1.5
        [&::-webkit-scrollbar-track]:bg-transparent
        [&::-webkit-scrollbar-thumb]:rounded-full
        [&::-webkit-scrollbar-thumb]:bg-white/15
        hover:[&::-webkit-scrollbar-thumb]:bg-[#B8955A]/60"
      >
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-1.5 px-3 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
              {group.title}
            </p>

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center justify-between rounded-xl px-3 py-2 font-sans text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "border-l-2 border-[#B8955A] bg-[#0B6E3D] text-white shadow-sm"
                        : "text-white/75 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        size={17}
                        strokeWidth={1.8}
                        className={
                          isActive
                            ? "text-[#E2C18C]"
                            : "text-white/60 transition-colors group-hover:text-[#E2C18C]"
                        }
                      />

                      {item.label}
                    </span>

                    {isActive && (
                      <ChevronRight
                        size={14}
                        className="text-[#E2C18C]"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Navigation */}
      <div className="shrink-0 space-y-0.5 border-t border-white/10 p-3">

        {/* Settings */}
        <Link
          href="/admin/settings"
          className={`flex items-center justify-between rounded-xl px-3 py-2 font-sans text-sm font-medium transition-all duration-200 ${
            isSettingsActive
              ? "border-l-2 border-[#B8955A] bg-[#0B6E3D] text-white shadow-sm"
              : "text-white/75 hover:bg-white/10 hover:text-white"
          }`}
        >
          <span className="flex items-center gap-2.5">
            <Settings
              size={17}
              strokeWidth={1.8}
              className={
                isSettingsActive
                  ? "text-[#E2C18C]"
                  : "text-white/60"
              }
            />

            Settings
          </span>

          {isSettingsActive && (
            <ChevronRight
              size={14}
              className="text-[#E2C18C]"
            />
          )}
        </Link>

        {/* Logout Error */}
        {logoutError && (
          <p
            role="alert"
            className="px-3 py-2 text-xs leading-5 text-red-300"
          >
            {logoutError}
          </p>
        )}

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 font-sans text-sm font-medium text-red-300 transition-colors hover:bg-red-500/15 hover:text-red-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut size={17} strokeWidth={1.8} />

          {isLoggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </aside>
  );
}
