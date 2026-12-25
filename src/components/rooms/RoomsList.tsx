"use client";

import { useState } from "react";
import { BedDouble, LayoutGrid, Snowflake, Wind } from "lucide-react";
import type { Room } from "@/types/room";
import RoomCard from "./RoomCard";

interface RoomsListProps {
  rooms: Room[];
}

type FilterType = "ALL" | "AC" | "NON_AC";

export default function RoomsList({ rooms }: RoomsListProps) {
  const [filter, setFilter] = useState<FilterType>("ALL");

  const acCount = rooms.filter((room) => room.category === "AC").length;
  const nonAcCount = rooms.filter((room) => room.category === "NON_AC").length;

  const filteredRooms =
    filter === "ALL"
      ? rooms
      : rooms.filter((room) => room.category === filter);

  if (rooms.length === 0) {
    return (
      <section className="bg-[#F7F5EF] px-5 py-14">
        <div className="mx-auto max-w-md rounded-2xl border border-[#E4E1D8] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F5EF] text-[#B8955A]">
            <BedDouble size={26} />
          </div>
          <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
            Rooms Coming Soon
          </h2>
          <p className="mt-2 font-sans text-sm leading-6 text-[#68736B]">
            Our comfortable rooms at Hotel Hiland will be listed here shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F7F5EF] px-5 pb-14 pt-6 sm:pb-16 sm:pt-8 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Top Bar: Heading + Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E4E1D8] pb-4">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-[#084C2B] sm:text-3xl">
              {filter === "ALL"
                ? "All Rooms"
                : filter === "AC"
                  ? "AC Rooms"
                  : "Non-AC Rooms"}
            </h2>
            <p className="mt-0.5 font-sans text-xs text-[#68736B] sm:text-sm">
              Showing {filteredRooms.length}{" "}
              {filteredRooms.length === 1 ? "room" : "rooms"} available
            </p>
          </div>

          {/* Clickable Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilter("ALL")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all duration-300 ${
                filter === "ALL"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <LayoutGrid size={14} />
              <span>All ({rooms.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setFilter("AC")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all duration-300 ${
                filter === "AC"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <Snowflake size={14} />
              <span>AC ({acCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setFilter("NON_AC")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all duration-300 ${
                filter === "NON_AC"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <Wind size={14} />
              <span>Non-AC ({nonAcCount})</span>
            </button>
          </div>
        </div>

        {/* Single Unified Grid */}
        {filteredRooms.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#E4E1D8] bg-white p-10 text-center shadow-sm">
            <p className="font-heading text-xl font-semibold text-[#084C2B]">
              No {filter === "AC" ? "AC" : "Non-AC"} rooms available
            </p>
            <p className="mt-2 font-sans text-sm text-[#68736B]">
              Please switch to another category or view all rooms.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
