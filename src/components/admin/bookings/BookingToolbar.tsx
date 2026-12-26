
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  X,
  XCircle,
} from "lucide-react";

import type { BookingFilter } from "./BookingsManager";

interface BookingToolbarProps {
  total: number;
  pending: number;
  confirmed: number;
  cancelled: number;

  filter: BookingFilter;
  filterCounts: Record<BookingFilter, number>;

  searchQuery: string;
  loading: boolean;

  error: string;
  success: string;

  onFilterChange: (value: BookingFilter) => void;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  onDismissError: () => void;
  onDismissSuccess: () => void;
}

export default function BookingToolbar({
  total,
  pending,
  confirmed,
  cancelled,
  filter,
  filterCounts,
  searchQuery,
  loading,
  error,
  success,
  onFilterChange,
  onSearchChange,
  onRefresh,
  onDismissError,
  onDismissSuccess,
}: BookingToolbarProps) {
  const stats = [
    {
      label: "Total",
      value: total,
      filter: "ALL" as const,
      icon: CalendarDays,
      color: "#084C2B",
      iconBg: "bg-[#F7F5EF]",
      iconColor: "text-[#084C2B]",
      activeBorder: "border-[#084C2B]/60",
      line: "bg-[#084C2B]/80",
    },
    {
      label: "Pending",
      value: pending,
      filter: "PENDING" as const,
      icon: Clock,
      color: "#D97706",
      iconBg: "bg-amber-50",
      iconColor: "text-amber-600",
      activeBorder: "border-amber-400",
      line: "bg-amber-500",
    },
    {
      label: "Confirmed",
      value: confirmed,
      filter: "CONFIRMED" as const,
      icon: CheckCircle2,
      color: "#059669",
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
      activeBorder: "border-emerald-400",
      line: "bg-emerald-600",
    },
    {
      label: "Cancelled",
      value: cancelled,
      filter: "CANCELLED" as const,
      icon: XCircle,
      color: "#DC2626",
      iconBg: "bg-red-50",
      iconColor: "text-red-600",
      activeBorder: "border-red-400",
      line: "bg-red-500",
    },
  ];

  const filters: BookingFilter[] = [
    "ALL",
    "PENDING",
    "CONFIRMED",
    "CANCELLED",
  ];

  return (
    <div className="space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <button
              key={stat.filter}
              type="button"
              onClick={() => onFilterChange(stat.filter)}
              className={`group relative overflow-hidden rounded-2xl border bg-white p-4 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md sm:p-5 ${
                filter === stat.filter
                  ? stat.activeBorder
                  : "border-[#E4E1D8]"
              }`}
            >
              <div className={`absolute inset-x-0 top-0 h-0.5 ${stat.line}`} />

              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
                  {stat.label}
                </p>

                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                >
                  <Icon size={16} />
                </div>
              </div>

              <p className="mt-2 font-heading text-2xl font-semibold text-[#084C2B] sm:text-3xl">
                {stat.value}
              </p>
            </button>
          );
        })}
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 shadow-sm sm:text-sm"
        >
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>

          <button
            type="button"
            onClick={onDismissError}
            aria-label="Dismiss error"
            className="ml-auto text-red-500 hover:text-red-700"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Success */}
      {success && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 shadow-sm sm:text-sm"
        >
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{success}</span>

          <button
            type="button"
            onClick={onDismissSuccess}
            aria-label="Dismiss message"
            className="ml-auto text-emerald-600 hover:text-emerald-800"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Booking Header */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-[#E4E1D8] bg-[#F7F5EF]/50 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#084C2B]">
              Booking Requests
            </h2>

            <p className="text-xs text-[#68736B]">
              Assign a room and confirm or cancel in one click.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex w-fit items-center justify-center gap-1.5 rounded-full border border-[#E4E1D8] bg-white px-4 py-2 text-xs font-semibold text-[#084C2B] transition hover:border-[#B8955A] hover:bg-[#F7F5EF] disabled:opacity-50"
          >
            <RefreshCw
              size={14}
              className={loading ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col gap-3 border-b border-[#E4E1D8] px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={15}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68736B]"
            />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name, phone, room, or HH-ID..."
              className="w-full rounded-full border border-[#E4E1D8] bg-[#F7F5EF]/60 py-2 pl-9 pr-4 text-base text-[#202923] outline-none transition focus:border-[#B8955A] focus:bg-white sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 lg:pb-0">
            {filters.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => onFilterChange(value)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === value
                    ? "bg-[#084C2B] text-white shadow-sm"
                    : "border border-[#E4E1D8] bg-white text-[#68736B] hover:border-[#B8955A] hover:text-[#084C2B]"
                }`}
              >
                {value === "ALL"
                  ? "All"
                  : value.charAt(0) + value.slice(1).toLowerCase()}{" "}
                <span className="opacity-75">
                  ({filterCounts[value]})
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
