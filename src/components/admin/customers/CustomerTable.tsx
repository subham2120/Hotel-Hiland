
import {
  UserRound,
  Phone,
  Mail,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  ClipboardList,
} from "lucide-react";

import type { Booking } from "@/types/booking";

export interface CustomerRecord {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  totalBookings: number;
  confirmedBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  lastBookingAt: string;
  bookings: Booking[];
}

interface CustomerTableProps {
  customers: CustomerRecord[];
  loading: boolean;
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getStatusStyle(status: string) {
  switch (status) {
    case "CONFIRMED":
      return "bg-emerald-50 text-emerald-700";

    case "CANCELLED":
      return "bg-red-50 text-red-700";

    default:
      return "bg-amber-50 text-amber-700";
  }
}

export default function CustomerTable({
  customers,
  loading,
}: CustomerTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
      <div className="border-b border-[#E4E1D8] bg-[#F7F5EF]/50 px-5 py-4">
        <h2 className="font-heading text-xl font-semibold text-[#084C2B]">
          All Customers
        </h2>

        <p className="mt-1 text-xs text-[#68736B]">
          Customer details and their complete booking history.
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center text-sm text-[#68736B]">
          Loading customers...
        </div>
      ) : customers.length === 0 ? (
        <div className="p-12 text-center">
          <ClipboardList
            size={32}
            className="mx-auto mb-3 text-[#B8955A]"
          />

          <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
            No customers found
          </h3>

          <p className="mt-1 text-sm text-[#68736B]">
            Customers will appear after submitting a booking request.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="border-b border-[#E4E1D8] bg-[#F7F5EF] text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
              <tr>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Bookings</th>
                <th className="px-5 py-4">Confirmed</th>
                <th className="px-5 py-4">Last Booking</th>
                <th className="px-5 py-4 text-right">History</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E4E1D8]">
              {customers.map((customer) => (
                <tr key={customer.id} className="group">
                  <td colSpan={6} className="p-0">
                    <details className="group/details">
                      <summary className="grid cursor-pointer list-none grid-cols-[1.3fr_1.5fr_0.8fr_0.8fr_1fr_50px] items-center gap-3 px-5 py-4 transition hover:bg-[#F7F5EF]/60">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#084C2B]/5 text-[#084C2B]">
                            <UserRound size={19} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#084C2B]">
                              {customer.customer_name}
                            </p>

                            <p className="text-[10px] text-[#68736B]">
                              {customer.totalBookings > 1
                                ? "Returning customer"
                                : "New customer"}
                            </p>
                          </div>
                        </div>

                        <div className="min-w-0 space-y-1">
                          <p className="flex items-center gap-1.5 text-xs text-[#68736B]">
                            <Phone size={12} />
                            {customer.customer_phone}
                          </p>

                          {customer.customer_email && (
                            <p className="flex items-center gap-1.5 truncate text-xs text-[#68736B]">
                              <Mail size={12} />
                              {customer.customer_email}
                            </p>
                          )}
                        </div>

                        <p className="font-semibold text-[#084C2B]">
                          {customer.totalBookings}
                        </p>

                        <p className="font-semibold text-emerald-700">
                          {customer.confirmedBookings}
                        </p>

                        <p className="text-xs text-[#68736B]">
                          {new Date(customer.lastBookingAt).toLocaleDateString(
                            "en-IN"
                          )}
                        </p>

                        <span className="flex justify-end text-[#B8955A]">
                          <ChevronDown
                            size={18}
                            className="group-open/details:hidden"
                          />
                          <ChevronUp
                            size={18}
                            className="hidden group-open/details:block"
                          />
                        </span>
                      </summary>

                      {/* Expanded Booking History */}
                      <div className="border-t border-[#E4E1D8] bg-[#F7F5EF]/50 px-5 py-4">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-heading font-semibold text-[#084C2B]">
                            Booking History
                          </h4>

                          <div className="flex flex-wrap gap-2 text-[10px]">
                            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-700">
                              Pending: {customer.pendingBookings}
                            </span>

                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700">
                              Confirmed: {customer.confirmedBookings}
                            </span>

                            <span className="rounded-full bg-red-50 px-2.5 py-1 text-red-700">
                              Cancelled: {customer.cancelledBookings}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          {customer.bookings.map((booking) => (
                            <div
                              key={booking.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E1D8] bg-white p-3"
                            >
                              <div>
                                <p className="text-xs font-semibold text-[#084C2B]">
                                  {formatDate(booking.check_in)} –{" "}
                                  {formatDate(booking.check_out)}
                                </p>

                                <p className="mt-1 text-[10px] text-[#68736B]">
                                  {booking.adults} Adults ·{" "}
                                  {booking.children} Children
                                </p>

                                <p className="mt-1 font-mono text-[10px] text-[#68736B]">
                                  {booking.id.slice(0, 8).toUpperCase()}
                                </p>
                              </div>

                              <div className="flex items-center gap-2">
                                <span
                                  className={`rounded-full px-3 py-1 text-[10px] font-semibold ${getStatusStyle(
                                    booking.status
                                  )}`}
                                >
                                  {booking.status}
                                </span>

                                <CalendarDays
                                  size={16}
                                  className="text-[#B8955A]"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && customers.length > 0 && (
        <div className="border-t border-[#E4E1D8] bg-[#F7F5EF]/50 px-5 py-3">
          <p className="text-xs text-[#68736B]">
            Showing {customers.length} customers
          </p>
        </div>
      )}
    </div>
  );
}
