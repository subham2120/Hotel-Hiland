"use client";

import {
  BedDouble,
  Check,
  ClipboardList,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  Save,
  StickyNote,
  Users,
  X,
} from "lucide-react";

import type { Booking, BookingStatus } from "@/types/booking";
import type { Room } from "@/types/room";
import type { BookingDraft } from "./BookingsManager";

interface BookingListProps {
  bookings: Booking[];
  totalBookings: number;
  rooms: Room[];
  drafts: Record<string, BookingDraft>;
  loading: boolean;
  savingId: string | null;
  today: string;
  expandedNotesId: string | null;

  onDraftChange: (
    bookingId: string,
    updates: Partial<BookingDraft>
  ) => void;

  onSave: (booking: Booking) => void;

  onQuickStatus: (
    booking: Booking,
    status: BookingStatus
  ) => void;

  onToggleNotes: (bookingId: string) => void;
}

const statusStyles: Record<BookingStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700 ring-amber-200",
  CONFIRMED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  CANCELLED: "bg-red-50 text-red-700 ring-red-200",
};

const statusDots: Record<BookingStatus, string> = {
  PENDING: "bg-amber-500",
  CONFIRMED: "bg-emerald-600",
  CANCELLED: "bg-red-500",
};

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getNightCount(checkIn: string, checkOut: string) {
  const start = new Date(`${checkIn}T00:00:00`).getTime();
  const end = new Date(`${checkOut}T00:00:00`).getTime();

  const diff = Math.round(
    (end - start) / (1000 * 60 * 60 * 24)
  );

  return diff > 0 ? diff : 0;
}

function getBookingRef(id: string) {
  return `HH-${id.slice(0, 8).toUpperCase()}`;
}

function getWhatsAppUrl(
  booking: Booking,
  assignedRoom?: Room | null
) {
  const digits = booking.customer_phone.replace(/\D/g, "");
  const phone = digits.length === 10 ? `91${digits}` : digits;

  const roomText = assignedRoom
    ? `\nRoom: #${assignedRoom.room_number} (${assignedRoom.category})`
    : "";

  const message = encodeURIComponent(
    `Hello ${booking.customer_name}, regarding your Hotel Hiland booking (${getBookingRef(booking.id)}):\n` +
      `Dates: ${formatDate(booking.check_in)} to ${formatDate(booking.check_out)}` +
      roomText +
      `\nStatus: ${booking.status}`
  );

  return `https://wa.me/${phone}?text=${message}`;
}

export default function BookingList({
  bookings,
  totalBookings,
  rooms,
  drafts,
  loading,
  savingId,
  today,
  expandedNotesId,
  onDraftChange,
  onSave,
  onQuickStatus,
  onToggleNotes,
}: BookingListProps) {
  function hasChanges(booking: Booking, draft: BookingDraft) {
    return (
      draft.status !== booking.status ||
      draft.roomId !== (booking.room_id ?? "") ||
      draft.adminNotes !== (booking.admin_notes ?? "")
    );
  }

  function renderRoomOptions(draft: BookingDraft) {
    return (
      <>
        <option value="">Assign room...</option>

        {rooms
          .filter(
            (room) =>
              room.is_active || room.id === draft.roomId
          )
          .map((room) => (
            <option key={room.id} value={room.id}>
              Room {room.room_number} · {room.category}
              {!room.is_active ? " (Inactive)" : ""}
            </option>
          ))}
      </>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center justify-center gap-2.5 p-12 text-sm text-[#68736B]">
          <Loader2 size={24} className="animate-spin text-[#B8955A]" />
          <span>Loading bookings...</span>
        </div>
      ) : bookings.length === 0 ? (
        /* Empty State */
        <div className="p-12 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F7F5EF] text-[#B8955A]">
            <ClipboardList size={24} />
          </div>

          <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
            No bookings found
          </h3>

          <p className="mt-1 text-sm text-[#68736B]">
            New customer booking requests will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile & Tablet Card View */}
          <div className="divide-y divide-[#E4E1D8] lg:hidden">
            {bookings.map((booking) => {
              const draft = drafts[booking.id];
              if (!draft) return null;

              const isSaving = savingId === booking.id;
              const isDirty = hasChanges(booking, draft);
              const isTodayCheckIn = booking.check_in === today;

              const nights = getNightCount(
                booking.check_in,
                booking.check_out
              );

              const assignedRoom = draft.roomId
                ? rooms.find((room) => room.id === draft.roomId)
                : null;

              const showNotes =
                expandedNotesId === booking.id ||
                Boolean(draft.adminNotes);

              return (
                <div
                  key={booking.id}
                  className={`space-y-3.5 p-4 transition-colors sm:p-5 ${
                    isDirty ? "bg-[#B8955A]/[0.04]" : "bg-white"
                  }`}
                >
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-heading text-lg font-semibold text-[#084C2B]">
                          {booking.customer_name}
                        </p>

                        {isTodayCheckIn && (
                          <span className="rounded-full bg-[#B8955A]/20 px-2 py-0.5 text-[10px] font-bold text-[#8A6A35]">
                            Today
                          </span>
                        )}
                      </div>

                      <p className="font-mono text-[11px] text-[#68736B]">
                        {getBookingRef(booking.id)} ·{" "}
                        {formatDateTime(booking.created_at)}
                      </p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ${
                        statusStyles[booking.status]
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          statusDots[booking.status]
                        }`}
                      />
                      {booking.status}
                    </span>
                  </div>

                  {/* Contact */}
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${booking.customer_phone}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E1D8] bg-[#F7F5EF]/60 px-3 py-1 text-xs font-medium text-[#202923]"
                    >
                      <Phone size={12} className="text-[#084C2B]" />
                      {booking.customer_phone}
                    </a>

                    <a
                      href={getWhatsAppUrl(booking, assignedRoom)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                    >
                      <MessageCircle size={12} />
                      WhatsApp
                    </a>
                  </div>

                  {booking.customer_email && (
                    <a
                      href={`mailto:${booking.customer_email}`}
                      className="flex items-center gap-1.5 break-all text-xs text-[#68736B]"
                    >
                      <Mail size={13} />
                      {booking.customer_email}
                    </a>
                  )}

                  {/* Dates and Guests */}
                  <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E4E1D8] bg-[#F7F5EF]/50 p-3 text-xs">
                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#68736B]">
                        Check-in
                      </p>
                      <p className="mt-0.5 font-semibold text-[#084C2B]">
                        {formatDate(booking.check_in)}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#68736B]">
                        Check-out
                      </p>
                      <p className="mt-0.5 font-semibold text-[#084C2B]">
                        {formatDate(booking.check_out)}
                      </p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold uppercase text-[#68736B]">
                        Guests
                      </p>
                      <p className="mt-0.5 font-semibold text-[#084C2B]">
                        {booking.adults + booking.children}
                        {nights > 0 ? ` · ${nights}N` : ""}
                      </p>
                    </div>
                  </div>

                  {booking.special_request && (
                    <div className="rounded-xl border border-[#E4E1D8] bg-[#F7F5EF]/60 px-3 py-2 text-xs text-[#202923]">
                      <span className="font-bold text-[#B8955A]">
                        Request:{" "}
                      </span>
                      {booking.special_request}
                    </div>
                  )}

                  {/* Room Assignment */}
                  <div className="flex items-center gap-2">
                    <select
                      value={draft.roomId}
                      onChange={(e) =>
                        onDraftChange(booking.id, {
                          roomId: e.target.value,
                        })
                      }
                      className={`flex-1 rounded-xl border bg-white px-3 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] ${
                        booking.status === "PENDING" && !draft.roomId
                          ? "border-amber-300"
                          : "border-[#E4E1D8]"
                      }`}
                    >
                      {renderRoomOptions(draft)}
                    </select>

                    <button
                      type="button"
                      onClick={() => onToggleNotes(booking.id)}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E4E1D8] bg-white text-[#68736B] hover:border-[#B8955A] hover:text-[#084C2B]"
                      title="Admin notes"
                    >
                      <StickyNote size={16} />
                    </button>
                  </div>

                  {assignedRoom && (
                    <p className="text-xs text-[#68736B]">
                      Room #{assignedRoom.room_number} · ₹
                      {Number(assignedRoom.price_per_night).toLocaleString(
                        "en-IN"
                      )}{" "}
                      / night
                    </p>
                  )}

                  {showNotes && (
                    <textarea
                      rows={2}
                      value={draft.adminNotes}
                      onChange={(e) =>
                        onDraftChange(booking.id, {
                          adminNotes: e.target.value,
                        })
                      }
                      placeholder="Add internal notes..."
                      className="w-full resize-none rounded-xl border border-[#E4E1D8] bg-white px-3 py-2 text-sm text-[#202923] outline-none focus:border-[#B8955A]"
                    />
                  )}

                  {/* Quick Actions */}
                  <div className="flex items-center gap-2">
                    {booking.status === "PENDING" && (
                      <>
                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() =>
                            onQuickStatus(booking, "CONFIRMED")
                          }
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#084C2B] py-2.5 text-xs font-semibold text-white transition hover:bg-[#0B6E3D] disabled:opacity-50"
                        >
                          {isSaving ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Check size={14} />
                          )}
                          Confirm
                        </button>

                        <button
                          type="button"
                          disabled={isSaving}
                          onClick={() =>
                            onQuickStatus(booking, "CANCELLED")
                          }
                          className="inline-flex items-center justify-center gap-1 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          <X size={14} />
                          Cancel
                        </button>
                      </>
                    )}

                    {booking.status !== "PENDING" && isDirty && (
                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => onSave(booking)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#084C2B] py-2.5 text-xs font-semibold text-white disabled:opacity-50"
                      >
                        {isSaving ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          <Save size={14} />
                        )}
                        Save Changes
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table View (No Horizontal Scroll) */}
          <div className="hidden lg:block">
            <table className="w-full table-fixed text-left text-sm">
              <thead className="border-b border-[#E4E1D8] bg-[#F7F5EF] text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
                <tr>
                  <th className="w-[28%] px-4 py-3.5">Customer</th>
                  <th className="w-[18%] px-3 py-3.5">Stay & Guests</th>
                  <th className="w-[24%] px-3 py-3.5">Room & Notes</th>
                  <th className="w-[13%] px-3 py-3.5">Status</th>
                  <th className="w-[17%] px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4E1D8]">
                {bookings.map((booking) => {
                  const draft = drafts[booking.id];
                  if (!draft) return null;

                  const isSaving = savingId === booking.id;
                  const isDirty = hasChanges(booking, draft);
                  const isTodayCheckIn = booking.check_in === today;
                  const nights = getNightCount(
                    booking.check_in,
                    booking.check_out
                  );

                  const assignedRoom = draft.roomId
                    ? rooms.find((room) => room.id === draft.roomId)
                    : null;

                  const isNotesOpen = expandedNotesId === booking.id;

                  return (
                    <tr
                      key={booking.id}
                      className={`align-top transition-colors ${
                        isDirty
                          ? "bg-[#B8955A]/[0.05]"
                          : "hover:bg-[#F7F5EF]/50"
                      }`}
                    >
                      {/* Customer */}
                      <td className="px-4 py-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate font-semibold text-[#084C2B]">
                            {booking.customer_name}
                          </p>

                          {isTodayCheckIn && (
                            <span className="shrink-0 rounded-full bg-[#B8955A]/20 px-2 py-0.5 text-[10px] font-bold text-[#8A6A35]">
                              Today
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex items-center gap-2">
                          <a
                            href={`tel:${booking.customer_phone}`}
                            className="inline-flex items-center gap-1 text-xs text-[#68736B] hover:text-[#0B6E3D]"
                          >
                            <Phone size={12} className="shrink-0" />
                            <span className="truncate">
                              {booking.customer_phone}
                            </span>
                          </a>

                          <a
                            href={getWhatsAppUrl(booking, assignedRoom)}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Message on WhatsApp"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                          >
                            <MessageCircle size={12} />
                          </a>
                        </div>

                        {booking.customer_email && (
                          <a
                            href={`mailto:${booking.customer_email}`}
                            className="mt-1 flex items-center gap-1.5 truncate text-xs text-[#68736B] hover:text-[#0B6E3D]"
                          >
                            <Mail size={12} className="shrink-0" />
                            <span className="truncate">
                              {booking.customer_email}
                            </span>
                          </a>
                        )}

                        <p className="mt-1.5 truncate font-mono text-[10px] text-[#68736B]">
                          {getBookingRef(booking.id)} ·{" "}
                          {formatDateTime(booking.created_at)}
                        </p>

                        {booking.special_request && (
                          <p className="mt-2 break-words rounded-lg bg-[#F7F5EF] px-2.5 py-1.5 text-[11px] text-[#68736B]">
                            <span className="font-semibold text-[#B8955A]">
                              Req:{" "}
                            </span>
                            {booking.special_request}
                          </p>
                        )}
                      </td>

                      {/* Stay & Guests (Merged to save space) */}
                      <td className="px-3 py-4">
                        <p className="text-xs font-semibold text-[#084C2B]">
                          {formatDate(booking.check_in)}
                        </p>

                        <p className="text-[11px] text-[#68736B]">
                          to {formatDate(booking.check_out)}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          {nights > 0 && (
                            <span className="rounded-full bg-[#F7F5EF] px-2 py-0.5 text-[10px] font-semibold text-[#084C2B]">
                              {nights}N
                            </span>
                          )}

                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F5EF] px-2 py-0.5 text-[10px] font-semibold text-[#084C2B]">
                            <Users size={11} className="text-[#B8955A]" />
                            {booking.adults}A
                            {booking.children > 0
                              ? ` · ${booking.children}C`
                              : ""}
                          </span>
                        </div>
                      </td>

                      {/* Room & Notes */}
                      <td className="px-3 py-4">
                        <select
                          value={draft.roomId}
                          onChange={(e) =>
                            onDraftChange(booking.id, {
                              roomId: e.target.value,
                            })
                          }
                          className={`w-full rounded-lg border bg-white px-2.5 py-2 text-xs text-[#202923] outline-none focus:border-[#B8955A] ${
                            booking.status === "PENDING" && !draft.roomId
                              ? "border-amber-300"
                              : "border-[#E4E1D8]"
                          }`}
                        >
                          {renderRoomOptions(draft)}
                        </select>

                        {assignedRoom && (
                          <p className="mt-1 text-[11px] font-medium text-[#68736B]">
                            ₹
                            {Number(
                              assignedRoom.price_per_night
                            ).toLocaleString("en-IN")}{" "}
                            / night
                          </p>
                        )}

                        <button
                          type="button"
                          onClick={() => onToggleNotes(booking.id)}
                          className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#68736B] hover:text-[#084C2B]"
                        >
                          <StickyNote size={12} />
                          {draft.adminNotes ? "Edit note" : "Add note"}
                        </button>

                        {isNotesOpen && (
                          <textarea
                            rows={2}
                            value={draft.adminNotes}
                            onChange={(e) =>
                              onDraftChange(booking.id, {
                                adminNotes: e.target.value,
                              })
                            }
                            placeholder="Internal note..."
                            className="mt-1.5 w-full resize-none rounded-lg border border-[#E4E1D8] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#B8955A]"
                          />
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-3 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold ring-1 ${
                            statusStyles[booking.status]
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              statusDots[booking.status]
                            }`}
                          />
                          {booking.status}
                        </span>
                      </td>

                      {/* Quick Actions */}
                      <td className="px-4 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {booking.status === "PENDING" && (
                            <>
                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() =>
                                  onQuickStatus(booking, "CONFIRMED")
                                }
                                className="inline-flex items-center gap-1 rounded-full bg-[#084C2B] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0B6E3D] disabled:opacity-50"
                              >
                                {isSaving ? (
                                  <Loader2
                                    size={12}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <Check size={12} />
                                )}
                                Confirm
                              </button>

                              <button
                                type="button"
                                disabled={isSaving}
                                onClick={() =>
                                  onQuickStatus(booking, "CANCELLED")
                                }
                                title="Cancel booking"
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700 transition hover:bg-red-100 disabled:opacity-50"
                              >
                                <X size={14} />
                              </button>
                            </>
                          )}

                          {booking.status !== "PENDING" && isDirty && (
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => onSave(booking)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#084C2B] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#B8955A] disabled:opacity-50"
                            >
                              {isSaving ? (
                                <Loader2
                                  size={12}
                                  className="animate-spin"
                                />
                              ) : (
                                <Save size={12} />
                              )}
                              Save
                            </button>
                          )}

                          {booking.status !== "PENDING" && !isDirty && (
                            <span className="text-xs text-[#68736B]">—</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Footer */}
      {!loading && bookings.length > 0 && (
        <div className="border-t border-[#E4E1D8] bg-[#F7F5EF]/50 px-5 py-3">
          <p className="text-xs text-[#68736B]">
            Showing {bookings.length} of {totalBookings} bookings
          </p>
        </div>
      )}

      {/* Booking Process Note */}
      <div className="flex items-start gap-3 border-t border-[#E4E1D8] bg-white p-4 shadow-sm">
        <BedDouble size={19} className="mt-0.5 shrink-0 text-[#B8955A]" />

        <div>
          <p className="text-sm font-semibold text-[#084C2B]">
            Booking Confirmation
          </p>

          <p className="mt-1 text-xs leading-5 text-[#68736B]">
            A booking remains pending until confirmed. Assign an active room
            before clicking Confirm. The database checks availability again to
            prevent overlapping confirmed bookings.
          </p>
        </div>
      </div>
    </div>
  );
}
