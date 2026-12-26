"use client";

import { useEffect, useState } from "react";
import {
  X,
  CalendarDays,
  BedDouble,
  UserRound,
  ImageOff,
  Check,
  CheckCircle2,
  Copy,
} from "lucide-react";

import {
  getAvailableRooms,
  submitBookingRequest,
} from "@/services/booking.service";

import type { Room } from "@/types/room";

interface BookingModalProps {
  onClose: () => void;
}

const WHATSAPP_NUMBER = "918420121106";

export default function BookingModal({ onClose }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [request, setRequest] = useState("");

  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const [loadingRooms, setLoadingRooms] = useState(false);
  const [roomError, setRoomError] = useState("");
  const [hasCheckedAvailability, setHasCheckedAvailability] = useState(false);

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const today = new Date();
  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const shortRef = bookingId
    ? `HH-${bookingId.slice(0, 8).toUpperCase()}`
    : "";

  const selectedRoom =
    availableRooms.find((room) => room.id === selectedRoomId) ?? null;

  const nights = (() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  })();

  const estimatedTotal =
    selectedRoom && nights > 0
      ? Number(selectedRoom.price_per_night) * nights
      : null;

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (previewImage) {
          setPreviewImage(null);
        } else {
          onClose();
        }
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [onClose, previewImage]);

  function resetAvailability() {
    setAvailableRooms([]);
    setSelectedRoomId(null);
    setRoomError("");
    setHasCheckedAvailability(false);
  }

  async function handleCopyRef() {
    if (!bookingId) return;
    try {
      await navigator.clipboard.writeText(shortRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in some browsers
    }
  }

  async function handleCheckAvailability() {
    setLoadingRooms(true);
    setRoomError("");
    setAvailableRooms([]);
    setSelectedRoomId(null);
    setHasCheckedAvailability(false);

    try {
      const rooms = await getAvailableRooms({
        checkIn,
        checkOut,
        adults: Number(adults),
        children: Number(children),
      });

      setAvailableRooms(rooms);
      setHasCheckedAvailability(true);
    } catch (error) {
      setRoomError(
        error instanceof Error
          ? error.message
          : "Unable to check room availability."
      );
    } finally {
      setLoadingRooms(false);
    }
  }

  async function handleSubmitBooking() {
    setSubmitError("");

    if (!name.trim()) {
      setSubmitError("Please enter your full name.");
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (!phone.trim() || phoneDigits.length < 7 || phoneDigits.length > 15) {
      setSubmitError("Please enter a valid mobile number.");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitError("Please enter a valid email address.");
      return;
    }

    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setSubmitError("Please select valid check-in and check-out dates.");
      return;
    }

    setIsSubmitting(true);

    try {
      const id = await submitBookingRequest({
        customerName: name.trim(),
        customerPhone: phone.trim(),
        customerEmail: email.trim(),
        checkIn,
        checkOut,
        adults: Number(adults),
        children: Number(children),
        roomId: selectedRoomId,
        specialRequest: request.trim(),
      });

      setBookingId(id);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your booking request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      {/* Booking Modal */}
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-0 backdrop-blur-sm sm:p-4"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          className="relative flex h-full w-full max-w-3xl flex-col overflow-hidden bg-[#F7F5EF] shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-2xl"
        >
          {/* Header */}
          <div className="flex shrink-0 items-center justify-between border-b border-[#E4E1D8] bg-white px-5 py-4 sm:px-7">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#B8955A]">
                HOTEL HILAND
              </p>

              <h2
                id="booking-title"
                className="mt-1 font-heading text-2xl font-semibold text-[#084C2B]"
              >
                Book Your Stay
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking form"
              className="rounded-full border border-[#E4E1D8] p-2 text-[#084C2B] transition hover:bg-[#F7F5EF]"
            >
              <X size={20} />
            </button>
          </div>

          {/* Success Screen */}
          {bookingId ? (
            <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
              {/* Perfect Circle Icon */}
              <div className="mb-5 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0B6E3D] ring-4 ring-emerald-50/70">
                <CheckCircle2 size={34} />
              </div>

              <h3 className="font-heading text-2xl font-semibold text-[#084C2B] sm:text-3xl">
                Request Submitted!
              </h3>

              <p className="mt-2.5 max-w-md text-sm leading-6 text-[#68736B]">
                Thank you for choosing Hotel Hiland. We have received your
                booking request and our team will contact you shortly to confirm
                your stay.
              </p>

              {/* Clean Reference & Summary Card */}
              <div className="mt-6 w-full max-w-sm rounded-2xl border border-[#E4E1D8] bg-white p-5 text-left shadow-sm">
                {/* Reference + Copy */}
                <div className="flex items-center justify-between border-b border-[#E4E1D8] pb-3.5">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#68736B]">
                      Booking Reference
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold tracking-wider text-[#084C2B]">
                      {shortRef}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyRef}
                    title="Copy reference ID"
                    aria-label="Copy booking reference"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E4E1D8] text-[#084C2B] transition hover:border-[#B8955A] hover:bg-[#F7F5EF]"
                  >
                    {copied ? (
                      <Check size={14} className="text-emerald-600" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>

                {/* Stay & Room Details */}
                <div className="mt-3.5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#68736B]">Check-in / Out</span>
                    <span className="text-right font-medium text-[#202923]">
                      {checkIn} → {checkOut}
                      {nights > 0 ? ` (${nights}N)` : ""}
                    </span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <span className="text-[#68736B]">Guests</span>
                    <span className="font-medium text-[#202923]">
                      {adults} Adults
                      {Number(children) > 0 ? `, ${children} Children` : ""}
                    </span>
                  </div>

                  <div className="flex justify-between gap-2">
                    <span className="text-[#68736B]">Room</span>
                    <span className="text-right font-medium text-[#084C2B]">
                      {selectedRoom
                        ? `Room #${selectedRoom.room_number} (${
                            selectedRoom.category === "AC" ? "AC" : "Non-AC"
                          })`
                        : "To be assigned"}
                    </span>
                  </div>

                  {estimatedTotal !== null && (
                    <div className="flex justify-between gap-2 border-t border-[#E4E1D8] pt-2">
                      <span className="font-medium text-[#68736B]">
                        Est. Total
                      </span>
                      <span className="font-bold text-[#084C2B]">
                        ₹{estimatedTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                </div>

                {copied && (
                  <p className="mt-2 text-center text-[11px] font-medium text-emerald-700">
                    Reference copied!
                  </p>
                )}

                <div className="mt-4 flex justify-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B8955A]/15 px-3.5 py-1 text-xs font-semibold text-[#8A6D3B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#B8955A]" />
                    Pending Confirmation
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex w-full max-w-sm flex-col gap-2.5 sm:flex-row sm:justify-center">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hello Hotel Hiland, I just submitted a booking request.\nRef: ${shortRef}\nName: ${name}\nDates: ${checkIn} to ${checkOut}${
                      selectedRoom
                        ? `\nRoom: #${selectedRoom.room_number} (${
                            selectedRoom.category === "AC" ? "AC" : "Non-AC"
                          })`
                        : ""
                    }`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[#084C2B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0B6E3D]"
                >
                  Message on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-[#E4E1D8] bg-white px-7 py-3 text-sm font-semibold text-[#202923] transition hover:border-[#084C2B]"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Form Body */}
              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
                {/* Stay Details */}
                <section>
                  <h3 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-[#084C2B]">
                    <CalendarDays size={19} className="text-[#B8955A]" />
                    Stay Details
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="space-y-2 text-sm font-medium text-[#202923]">
                      Check-in Date *
                      <input
                        required
                        type="date"
                        min={todayString}
                        value={checkIn}
                        onChange={(e) => {
                          setCheckIn(e.target.value);
                          resetAvailability();

                          if (checkOut && e.target.value >= checkOut) {
                            setCheckOut("");
                          }
                        }}
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      />
                    </label>

                    <label className="space-y-2 text-sm font-medium text-[#202923]">
                      Check-out Date *
                      <input
                        required
                        type="date"
                        min={checkIn || todayString}
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          resetAvailability();
                        }}
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      />
                    </label>

                    <label className="space-y-2 text-sm font-medium text-[#202923]">
                      Adults *
                      <select
                        value={adults}
                        onChange={(e) => {
                          setAdults(e.target.value);
                          resetAvailability();
                        }}
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} Adults
                          </option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-2 text-sm font-medium text-[#202923]">
                      Children
                      <select
                        value={children}
                        onChange={(e) => {
                          setChildren(e.target.value);
                          resetAvailability();
                        }}
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      >
                        {[0, 1, 2, 3, 4].map((n) => (
                          <option key={n} value={n}>
                            {n} Children
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                </section>

                <div className="border-t border-[#E4E1D8]" />

                {/* Room Selection */}
                <section>
                  <h3 className="mb-2 flex items-center gap-2 font-heading text-lg font-semibold text-[#084C2B]">
                    <BedDouble size={19} className="text-[#B8955A]" />
                    Choose Your Room

                    <span className="text-xs font-normal text-[#68736B]">
                      (Optional)
                    </span>
                  </h3>

                  <p className="mb-4 text-sm text-[#68736B]">
                    Explore available rooms and select one, or skip this step.
                  </p>

                  <button
                    type="button"
                    disabled={!checkIn || !checkOut || loadingRooms}
                    onClick={handleCheckAvailability}
                    className="rounded-full bg-[#084C2B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B8955A] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {loadingRooms ? "Checking Rooms..." : "Check Available Rooms"}
                  </button>

                  {roomError && (
                    <p className="mt-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                      {roomError}
                    </p>
                  )}

                  {availableRooms.length > 0 && (
                    <div className="mt-5 space-y-4">
                      <p className="text-sm font-semibold text-[#084C2B]">
                        {availableRooms.length} Available Room(s)
                      </p>

                      {availableRooms.map((room) => {
                        const roomImage = room.images?.[0] || null;
                        const isSelected = selectedRoomId === room.id;

                        return (
                          <div
                            key={room.id}
                            className={`overflow-hidden rounded-2xl border bg-white transition ${
                              isSelected
                                ? "border-[#0B6E3D] ring-2 ring-[#0B6E3D]/20"
                                : "border-[#E4E1D8] hover:border-[#B8955A]"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row">
                              {/* Room Image */}
                              <div className="relative h-48 w-full shrink-0 bg-[#F0EDE4] sm:h-auto sm:w-44">
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-[#68736B]">
                                  <ImageOff size={26} />
                                  <span className="mt-2 text-xs">
                                    Image unavailable
                                  </span>
                                </div>

                                {roomImage && (
                                  <button
                                    type="button"
                                    onClick={() => setPreviewImage(roomImage)}
                                    aria-label={`View room ${room.room_number} photo`}
                                    className="absolute inset-0 h-full w-full"
                                  >
                                    <img
                                      src={roomImage}
                                      alt={`Hotel room ${room.room_number}`}
                                      className="h-full w-full object-cover"
                                      onError={(event) => {
                                        event.currentTarget.style.display = "none";
                                      }}
                                    />
                                  </button>
                                )}
                              </div>

                              {/* Room Details */}
                              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                                <div>
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <h4 className="font-heading text-lg font-semibold text-[#084C2B]">
                                        Room {room.room_number}
                                      </h4>

                                      <p className="mt-1 text-sm text-[#68736B]">
                                        {room.category} · {room.bed_type}
                                      </p>
                                    </div>

                                    <div className="text-right">
                                      <p className="text-lg font-bold text-[#084C2B]">
                                        ₹{room.price_per_night}
                                      </p>
                                      <p className="text-xs text-[#68736B]">
                                        Per night
                                      </p>
                                    </div>
                                  </div>

                                  <p className="mt-3 text-sm text-[#68736B]">
                                    Capacity: {room.capacity} guests
                                  </p>

                                  {room.description && (
                                    <p className="mt-2 text-sm text-[#68736B]">
                                      {room.description}
                                    </p>
                                  )}
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                  {roomImage && (
                                    <button
                                      type="button"
                                      onClick={() => setPreviewImage(roomImage)}
                                      className="text-xs font-semibold text-[#B8955A] hover:underline"
                                    >
                                      View Photo
                                    </button>
                                  )}

                                  <button
                                    type="button"
                                    onClick={() => setSelectedRoomId(room.id)}
                                    className={`ml-auto flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                                      isSelected
                                        ? "bg-[#0B6E3D] text-white"
                                        : "border border-[#0B6E3D] text-[#0B6E3D] hover:bg-[#0B6E3D] hover:text-white"
                                    }`}
                                  >
                                    {isSelected ? (
                                      <>
                                        <Check size={14} />
                                        Selected
                                      </>
                                    ) : (
                                      "Select Room"
                                    )}
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {hasCheckedAvailability && availableRooms.length === 0 && (
                    <p className="mt-3 rounded-xl border border-[#E4E1D8] bg-white p-4 text-sm text-[#68736B]">
                      No rooms are available for your selected dates.
                      Please try different dates.
                    </p>
                  )}

                  {selectedRoomId && (
                    <button
                      type="button"
                      onClick={() => setSelectedRoomId(null)}
                      className="mt-3 text-xs font-semibold text-[#68736B] underline"
                    >
                      Remove room selection
                    </button>
                  )}
                </section>

                <div className="border-t border-[#E4E1D8]" />

                {/* Guest Information */}
                <section>
                  <h3 className="mb-4 flex items-center gap-2 font-heading text-lg font-semibold text-[#084C2B]">
                    <UserRound size={19} className="text-[#B8955A]" />
                    Guest Information
                  </h3>

                  <div className="space-y-4">
                    <label className="block space-y-2 text-sm font-medium text-[#202923]">
                      Full Name *
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block space-y-2 text-sm font-medium text-[#202923]">
                        Mobile Number *
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Enter mobile number"
                          className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                        />
                      </label>

                      <label className="block space-y-2 text-sm font-medium text-[#202923]">
                        Email Address
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter email address"
                          className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                        />
                      </label>
                    </div>

                    <label className="block space-y-2 text-sm font-medium text-[#202923]">
                      Special Request (Optional)
                      <textarea
                        rows={3}
                        value={request}
                        onChange={(e) => setRequest(e.target.value)}
                        placeholder="Any special request?"
                        className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                      />
                    </label>
                  </div>
                </section>
              </div>

              {/* Footer */}
              <div className="shrink-0 border-t border-[#E4E1D8] bg-white px-5 py-4 sm:px-7">
                {submitError && (
                  <p className="mb-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                    {submitError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSubmitBooking}
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-[#084C2B] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#B8955A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting
                    ? "Submitting Request..."
                    : "Submit Booking Request"}
                </button>

                <p className="mt-2 text-center text-xs text-[#68736B]">
                  No online payment required. Our team will contact you.
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Full Image Preview */}
      {previewImage && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPreviewImage(null);
            }
          }}
        >
          <button
            type="button"
            onClick={() => setPreviewImage(null)}
            aria-label="Close image preview"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
          >
            <X size={22} />
          </button>

          <img
            src={previewImage}
            alt="Hotel room preview"
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
