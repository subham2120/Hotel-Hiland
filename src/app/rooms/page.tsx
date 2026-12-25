import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";

import RoomsHero from "@/components/rooms/RoomsHero";
import RoomsList from "@/components/rooms/RoomsList";
import { getActiveRooms } from "@/services/room.service";

export const metadata: Metadata = {
  title: "Rooms & Accommodation | Hotel Hiland, Kolkata",
  description:
    "Explore clean and comfortable AC & Non-AC rooms at Hotel Hiland, opposite Ruby Hospital, Kolkata.",
};

async function RoomsContent() {
  // Next.js ko batata hai ki yeh dynamic request hai (Date.now() prerender error fix)
  await connection();

  const rooms = await getActiveRooms();

  return <RoomsList rooms={rooms} />;
}

function RoomsLoadingFallback() {
  return (
    <section className="bg-[#F7F5EF] px-5 py-14 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm"
            >
              <div className="h-60 animate-pulse bg-[#E4E1D8]/60" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-1/2 animate-pulse rounded bg-[#E4E1D8]/60" />
                <div className="h-4 w-full animate-pulse rounded bg-[#E4E1D8]/40" />
                <div className="h-10 w-full animate-pulse rounded-full bg-[#E4E1D8]/60" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function RoomsPage() {
  return (
    <main className="min-h-screen bg-[#F7F5EF]">
      <RoomsHero />

      <Suspense fallback={<RoomsLoadingFallback />}>
        <RoomsContent />
      </Suspense>
    </main>
  );
}
