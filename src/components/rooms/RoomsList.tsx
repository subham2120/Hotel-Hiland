"use client";

import { useState } from "react";
import {
  BedDouble,
  LayoutGrid,
  Snowflake,
  Wind,
  X,
} from "lucide-react";

import type { Room, RoomType } from "@/types/room";
import RoomCard from "./RoomCard";

interface RoomsListProps {
  rooms: Room[];
}

type CategoryFilter = "ALL" | "AC" | "NON_AC";
type TypeFilter = "ALL" | RoomType;

const roomTypeOptions: { value: TypeFilter; label: string }[] = [
  { value: "ALL", label: "All Types" },
  { value: "STANDARD", label: "Standard" },
  { value: "DELUXE", label: "Deluxe" },
  { value: "SUPER_DELUXE", label: "Super Deluxe" },
  { value: "SUITE", label: "Suite" },
];

export default function RoomsList({ rooms }: RoomsListProps) {
  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>("ALL");
  const [typeFilter, setTypeFilter] =
    useState<TypeFilter>("ALL");

  const acCount = rooms.filter(
    (room) => room.category === "AC"
  ).length;
  const nonAcCount = rooms.filter(
    (room) => room.category === "NON_AC"
  ).length;

  const filteredRooms = rooms.filter((room) => {
    const matchesCategory =
      categoryFilter === "ALL" || room.category === categoryFilter;
    const matchesType =
      typeFilter === "ALL" || room.room_type === typeFilter;
    return matchesCategory && matchesType;
  });

  const hasActiveFilters =
    categoryFilter !== "ALL" || typeFilter !== "ALL";

  const getHeading = () => {
    if (typeFilter !== "ALL") {
      return (
        roomTypeOptions.find((option) => option.value === typeFilter)
          ?.label + " Rooms"
      );
    }
    if (categoryFilter === "AC") return "AC Rooms";
    if (categoryFilter === "NON_AC") return "Non-AC Rooms";
    return "All Rooms";
  };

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
      <div className="mx-auto max-w-7xl space-y-5">
        {/* Compact Single-Row Header + Filters */}
        <div className="flex flex-col gap-4 border-b border-[#E4E1D8] pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-[#084C2B] sm:text-3xl">
              {getHeading()}
            </h2>
            <p className="mt-0.5 font-sans text-xs text-[#68736B] sm:text-sm">
              Showing {filteredRooms.length}{" "}
              {filteredRooms.length === 1 ? "room" : "rooms"} available
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Category Pills */}
            <button
              type="button"
              onClick={() => setCategoryFilter("ALL")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-all duration-200 ${
                categoryFilter === "ALL"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <LayoutGrid size={14} />
              All ({rooms.length})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter("AC")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-all duration-200 ${
                categoryFilter === "AC"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <Snowflake size={14} />
              AC ({acCount})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter("NON_AC")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-sans text-xs font-semibold transition-all duration-200 ${
                categoryFilter === "NON_AC"
                  ? "bg-[#084C2B] text-white shadow-sm"
                  : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
              }`}
            >
              <Wind size={14} />
              Non-AC ({nonAcCount})
            </button>

            {/* Subtle Divider on Desktop */}
            <span className="hidden h-6 w-px bg-[#E4E1D8] sm:block" />

            {/* Room Type Dropdown */}
            <div className="w-full sm:w-44">
              <label htmlFor="room-type-filter" className="sr-only">
                Filter by Room Type
              </label>
              <select
                id="room-type-filter"
                value={typeFilter}
                onChange={(event) =>
                  setTypeFilter(event.target.value as TypeFilter)
                }
                className="w-full rounded-full border border-[#E4E1D8] bg-white px-4 py-2 font-sans text-xs font-semibold text-[#202923] outline-none transition focus:border-[#B8955A] focus:ring-2 focus:ring-[#B8955A]/20"
              >
                {roomTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips (only shown when a filter is active) */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#68736B]">
              Active:
            </span>
            {categoryFilter !== "ALL" && (
              <button
                type="button"
                onClick={() => setCategoryFilter("ALL")}
                className="inline-flex items-center gap-1 rounded-full bg-[#E8EFE9] px-2.5 py-1 text-xs font-semibold text-[#084C2B] hover:bg-[#d7e5da]"
              >
                {categoryFilter === "AC" ? "AC" : "Non-AC"}
                <X size={12} />
              </button>
            )}
            {typeFilter !== "ALL" && (
              <button
                type="button"
                onClick={() => setTypeFilter("ALL")}
                className="inline-flex items-center gap-1 rounded-full bg-[#F1EBDD] px-2.5 py-1 text-xs font-semibold text-[#8A6A35] hover:bg-[#e7dec7]"
              >
                {
                  roomTypeOptions.find(
                    (option) => option.value === typeFilter
                  )?.label
                }
                <X size={12} />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCategoryFilter("ALL");
                setTypeFilter("ALL");
              }}
              className="text-xs font-semibold text-[#084C2B] underline underline-offset-2 hover:text-[#B8955A]"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Rooms Grid */}
        {filteredRooms.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border border-[#E4E1D8] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5EF] text-[#B8955A]">
              <BedDouble size={23} />
            </div>
            <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
              No Rooms Found
            </h3>
            <p className="mt-2 font-sans text-sm text-[#68736B]">
              No rooms match your selected filters. Try changing the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter("ALL");
                setTypeFilter("ALL");
              }}
              className="mt-5 rounded-full bg-[#084C2B] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0B6E3D]"
            >
              View All Rooms
            </button>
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
