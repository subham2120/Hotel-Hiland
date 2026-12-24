import Link from "next/link";
import {
  BedDouble,
  CalendarCheck,
  Home,
  Images,
  ExternalLink,
  Inbox,
  Users,
} from "lucide-react";


const quickActions = [
  {
    label: "Manage Home Page",
    href: "/admin/home",
    icon: Home,
    primary: true,
  },
  {
    label: "Manage Rooms",
    href: "/admin/rooms",
    icon: BedDouble,
    primary: false,
  },
  {
    label: "Upload Gallery",
    href: "/admin/gallery",
    icon: Images,
    primary: false,
  },
  {
    label: "View Bookings",
    href: "/admin/bookings",
    icon: CalendarCheck,
    primary: false,
  },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header Welcome Strip + View Live Website */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#B8955A]">
            Welcome back, Administrator
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold text-[#084C2B] sm:text-4xl">
            Dashboard Overview
          </h2>
        </div>

        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E4E1D8] bg-white px-5 py-2.5 font-sans text-xs font-semibold text-[#084C2B] shadow-sm transition-colors hover:border-[#B8955A] hover:text-[#B8955A]"
        >
          <span>View Live Website</span>
          <ExternalLink size={14} />
        </Link>
      </div>

      {/* Quick Actions Banner */}
      <div className="rounded-2xl border border-[#B8955A]/30 bg-[#084C2B] p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2C18C]">
              Hotel Hiland • Kolkata
            </p>
            <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
              Manage Everything From One Place
            </h3>
            <p className="mt-1 max-w-xl font-sans text-xs leading-5 text-white/75 sm:text-sm">
              Update homepage content, room details, gallery photos, bookings,
              and customers quickly.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-sans text-xs font-semibold transition-all duration-200 ${
                    action.primary
                      ? "bg-[#B8955A] text-white hover:bg-[#E2C18C] hover:text-[#084C2B]"
                      : "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#084C2B]"
                  }`}
                >
                  <Icon size={14} />
                  <span>{action.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Panels (Ready for Supabase) */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Recent Bookings */}
        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E4E1D8] pb-3.5">
            <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
              Recent Bookings
            </h3>
            <Link
              href="/admin/bookings"
              className="font-sans text-xs font-semibold text-[#0B6E3D] hover:text-[#B8955A]"
            >
              View All
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5EF] text-[#68736B]">
              <Inbox size={22} />
            </div>
            <p className="mt-3 font-sans text-sm font-medium text-[#202923]">
              No bookings yet
            </p>
            <p className="mt-1 max-w-xs font-sans text-xs text-[#68736B]">
              Live booking records will appear here once Supabase is connected.
            </p>
          </div>
        </div>

        {/* Recent Customers */}
        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E4E1D8] pb-3.5">
            <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
              Recent Customers
            </h3>
            <Link
              href="/admin/customers"
              className="font-sans text-xs font-semibold text-[#0B6E3D] hover:text-[#B8955A]"
            >
              View All
            </Link>
          </div>

          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5EF] text-[#68736B]">
              <Users size={22} />
            </div>
            <p className="mt-3 font-sans text-sm font-medium text-[#202923]">
              No customers yet
            </p>
            <p className="mt-1 max-w-xs font-sans text-xs text-[#68736B]">
              Guest profiles and stay history will appear here once Supabase is
              connected.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
