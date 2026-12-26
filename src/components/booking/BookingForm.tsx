
"use client";

import { useState } from "react";
import { CalendarDays, Users, BedDouble } from "lucide-react";

export default function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [selectedRoom, setSelectedRoom] = useState("");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [request, setRequest] = useState("");

  return (
    <section className="min-h-screen bg-[#F7F5EF] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">

        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8955A]">
            HOTEL HILAND
          </p>
          <h1 className="mt-2 font-heading text-4xl font-semibold text-[#084C2B]">
            Book Your Stay
          </h1>
          <p className="mt-3 text-sm text-[#68736B]">
            Share your stay details and our team will contact you.
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm sm:p-8">

          {/* Stay Details */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-[#084C2B]">
              <CalendarDays size={20} className="text-[#B8955A]" />
              Stay Details
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium text-[#202923]">
                Check-in Date *
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
                />
              </label>

              <label className="space-y-2 text-sm font-medium text-[#202923]">
                Check-out Date *
                <input
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
                />
              </label>

              <label className="space-y-2 text-sm font-medium text-[#202923]">
                Adults *
                <select
                  value={adults}
                  onChange={(e) => setAdults(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>{n} Adults</option>
                  ))}
                </select>
              </label>

              <label className="space-y-2 text-sm font-medium text-[#202923]">
                Children
                <select
                  value={children}
                  onChange={(e) => setChildren(e.target.value)}
                  className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-3 outline-none focus:border-[#0B6E3D]"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>{n} Children</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="border-t border-[#E4E1D8]" />

          {/* Optional Room */}
          <div>
            <h2 className="mb-2 flex items-center gap-2 font-heading text-xl font-semibold text-[#084C2B]">
              <BedDouble size={20} className="text-[#B8955A]" />
              Select a Room
              <span className="text-xs font-normal text-[#68736B]">(Optional)</span>
            </h2>

            <p className="mb-4 text-sm text-[#68736B]">
              You can choose a room after checking availability, or skip this step.
            </p>

            <button
              type="button"
              className="rounded-full border border-[#084C2B] px-5 py-2.5 text-sm font-semibold text-[#084C2B] hover:bg-[#084C2B] hover:text-white"
            >
              Check Available Rooms
            </button>

            {selectedRoom && (
              <p className="mt-3 text-sm text-[#0B6E3D]">
                Selected room: {selectedRoom}
              </p>
            )}
          </div>

          <div className="border-t border-[#E4E1D8]" />

          {/* Guest Details */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 font-heading text-xl font-semibold text-[#084C2B]">
              <Users size={20} className="text-[#B8955A]" />
              Guest Details
            </h2>

            <div className="space-y-4">
              <label className="block space-y-2 text-sm font-medium text-[#202923]">
                Full Name *
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-2 text-sm font-medium text-[#202923]">
                  Mobile Number *
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter mobile number"
                    className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
                  />
                </label>

                <label className="block space-y-2 text-sm font-medium text-[#202923]">
                  Email Address
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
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
                  className="w-full rounded-xl border border-[#E4E1D8] px-4 py-3 outline-none focus:border-[#0B6E3D]"
                />
              </label>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-full bg-[#084C2B] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B8955A]"
          >
            Submit Booking Request
          </button>

          <p className="text-center text-xs text-[#68736B]">
            No online payment required. Our team will contact you to confirm your booking.
          </p>
        </div>
      </div>
    </section>
  );
}
