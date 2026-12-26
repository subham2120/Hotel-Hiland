
import {
  Users,
  CalendarDays,
  UserCheck,
  Clock,
} from "lucide-react";

interface CustomerStatsProps {
  totalCustomers: number;
  totalBookings: number;
  returningCustomers: number;
  pendingBookings: number;
}

export default function CustomerStats({
  totalCustomers,
  totalBookings,
  returningCustomers,
  pendingBookings,
}: CustomerStatsProps) {
  const stats = [
    {
      title: "Total Customers",
      value: totalCustomers,
      icon: Users,
      color: "text-[#084C2B]",
      bg: "bg-[#F7F5EF]",
      line: "bg-[#084C2B]",
    },
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: CalendarDays,
      color: "text-[#B8955A]",
      bg: "bg-[#B8955A]/10",
      line: "bg-[#B8955A]",
    },
    {
      title: "Returning Customers",
      value: returningCustomers,
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      line: "bg-emerald-600",
    },
    {
      title: "Pending Requests",
      value: pendingBookings,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50",
      line: "bg-amber-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-4 shadow-sm sm:p-5"
          >
            <div
              className={`absolute inset-x-0 top-0 h-0.5 ${stat.line}`}
            />

            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#68736B] sm:text-xs">
                {stat.title}
              </p>

              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
              >
                <Icon size={17} />
              </div>
            </div>

            <p className="mt-3 font-heading text-2xl font-semibold text-[#084C2B] sm:text-3xl">
              {stat.value}
            </p>
          </div>
        );
      })}
    </div>
  );
}
