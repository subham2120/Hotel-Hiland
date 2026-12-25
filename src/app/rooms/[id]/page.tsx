import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Hash,
  Snowflake,
  Users,
  Wind,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import RoomGallery from "@/components/rooms/RoomGallery";
import type { Room } from "@/types/room";

interface RoomDetailsPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function RoomDetailsContent({ params }: RoomDetailsPageProps) {
  await connection();

  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error("Room details fetch error:", error.message);
    throw new Error("Unable to load room details.");
  }

  if (!data) {
    notFound();
  }

  const room = data as Room;
  const isAC = room.category === "AC";

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E4E1D8] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 font-sans text-xs text-[#68736B] sm:text-sm lg:px-8">
          <nav className="flex flex-wrap items-center gap-2">
            <Link href="/" className="transition-colors hover:text-[#084C2B]">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/rooms"
              className="transition-colors hover:text-[#084C2B]"
            >
              Rooms
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#084C2B]">
              Room {room.room_number}
            </span>
          </nav>

          <Link
            href="/rooms"
            className="inline-flex items-center gap-1.5 font-semibold text-[#084C2B] transition-colors hover:text-[#B8955A]"
          >
            <ArrowLeft size={14} />
            <span>Back to Rooms</span>
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:pt-10 lg:px-8">
        {/* Clean Heading (No Description Clutter) */}
        <div className="mb-6 border-b border-[#E4E1D8] pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider ${
                isAC
                  ? "bg-[#084C2B] text-white"
                  : "border border-[#B8955A]/40 bg-[#B8955A]/15 text-[#8A6D3B]"
              }`}
            >
              {isAC ? <Snowflake size={12} /> : <Wind size={12} />}
              {isAC ? "AC Room" : "Non-AC Room"}
            </span>

            <span className="inline-flex items-center gap-2 font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#B8955A]">
              <span className="h-[1px] w-5 bg-[#B8955A]" />
              Hotel Hiland
            </span>
          </div>

          <h1 className="mt-3 font-heading text-3xl font-semibold text-[#084C2B] sm:text-5xl">
            Room {room.room_number}
          </h1>
        </div>

        {/* Gallery + Description (Left) & Sticky Info Card (Right) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_0.85fr] lg:items-start">
          {/* Left Column */}
          <div className="space-y-6">
            <RoomGallery
              images={room.images ?? []}
              roomNumber={room.room_number}
            />

            {/* Description Card Below Gallery */}
            <div className="rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-sm sm:p-7">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-[1px] w-5 bg-[#B8955A]" />
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#B8955A]">
                  Overview
                </p>
              </div>

              <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
                About This Room
              </h2>

              <p className="mt-3 whitespace-pre-line font-sans text-sm leading-7 text-[#68736B] sm:text-base">
                {room.description ||
                  "Enjoy a comfortable and peaceful stay at Hotel Hiland, Kolkata."}
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Room Info Card */}
          <aside className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-6 shadow-sm sm:p-7 lg:sticky lg:top-24">
            {/* Top Gold Accent Bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-[#B8955A]" />

            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#B8955A]">
              Price per night
            </p>

            <div className="mt-1.5 flex items-baseline gap-1.5">
              <p className="font-heading text-4xl font-semibold text-[#084C2B]">
                ₹{Number(room.price_per_night).toLocaleString("en-IN")}
              </p>
              <span className="font-sans text-xs text-[#68736B]">/ night</span>
            </div>

            <div className="my-5 border-t border-[#E4E1D8]" />

            <h2 className="font-heading text-xl font-semibold text-[#084C2B]">
              Room Information
            </h2>

            <div className="mt-4 divide-y divide-[#E4E1D8]/70 font-sans text-sm">
              <div className="flex items-center justify-between gap-4 py-3">
                <span className="inline-flex items-center gap-2 text-[#68736B]">
                  <Hash size={15} className="text-[#B8955A]" />
                  Room Number
                </span>
                <span className="font-semibold text-[#202923]">
                  #{room.room_number}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <span className="inline-flex items-center gap-2 text-[#68736B]">
                  {isAC ? (
                    <Snowflake size={15} className="text-[#B8955A]" />
                  ) : (
                    <Wind size={15} className="text-[#B8955A]" />
                  )}
                  Category
                </span>
                <span className="font-semibold text-[#202923]">
                  {isAC ? "AC" : "Non-AC"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 py-3">
                <span className="inline-flex items-center gap-2 text-[#68736B]">
                  <Users size={15} className="text-[#B8955A]" />
                  Guest Capacity
                </span>
                <span className="font-semibold text-[#202923]">
                  {room.capacity} Guests
                </span>
              </div>

              {room.bed_type && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="inline-flex items-center gap-2 text-[#68736B]">
                    <BedDouble size={15} className="text-[#B8955A]" />
                    Bed Type
                  </span>
                  <span className="font-semibold text-[#202923]">
                    {room.bed_type}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6">
              <Link
                href="/contact"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#084C2B] px-5 py-3.5 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8955A]"
              >
                <span>Enquire About This Room</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <p className="mt-3 text-center font-sans text-xs text-[#68736B]">
                Contact us for availability &amp; room booking enquiries.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function RoomDetailsLoading() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 lg:px-8">
      <div className="mb-6 h-10 w-56 animate-pulse rounded-lg bg-[#E4E1D8]/60" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_0.85fr]">
        <div className="space-y-6">
          <div className="h-[350px] animate-pulse rounded-2xl bg-[#E4E1D8]/60 sm:h-[480px]" />
          <div className="h-36 animate-pulse rounded-2xl bg-[#E4E1D8]/50" />
        </div>
        <div className="h-96 animate-pulse rounded-2xl bg-[#E4E1D8]/60" />
      </div>
    </section>
  );
}

export default function RoomDetailsPage({ params }: RoomDetailsPageProps) {
  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      <Suspense fallback={<RoomDetailsLoading />}>
        <RoomDetailsContent params={params} />
      </Suspense>
    </main>
  );
}
