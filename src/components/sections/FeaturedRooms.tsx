import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Wifi,
  Wind,
  BedDouble,
  Phone,
  Check,
} from "lucide-react";

const rooms = [
  {
    id: "single-room",
    name: "Single Room",
    category: "AC & Non-AC Available",
    guests: "1 Guest",
    bed: "Single Bed",
    image: "/images/room-single.jpeg",
    description:
      "A neat and comfortable room ideal for solo travelers visiting Kolkata for work, medical, or personal trips.",
    features: ["AC / Non-AC Option", "Attached Washroom", "Free Wi-Fi", "Room Service"],
  },
  {
    id: "double-bed-room",
    name: "Double Bed Room",
    category: "AC & Non-AC Available",
    guests: "Up to 2 Guests",
    bed: "Double Bed",
    image: "/images/room-double.jpeg",
    description:
      "Clean and spacious room with a comfortable double bed—great for couples, families, and longer stays.",
    features: ["AC / Non-AC Option", "Attached Washroom", "Free Wi-Fi", "Room Service"],
  },
];

export default function FeaturedRooms() {
  return (
    <section className="bg-background px-6 py-10 md:py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
              Stay With Comfort
            </p>
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Our Rooms
            </h2>
          </div>

          <Link
            href="/rooms"
            className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-accent pb-1 font-sans text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            <span>View All Rooms</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Horizontal Alternating Room Rows */}
        <div className="space-y-5">
          {rooms.map((room, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={room.id}
                className="group grid overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:border-accent/60 hover:shadow-lg md:grid-cols-12"
              >
                {/* Room Image (5 cols on desktop) */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden bg-primary/10 md:col-span-5 md:aspect-auto md:min-h-[250px] ${
                    isReversed ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <span className="absolute left-3.5 top-3.5 rounded-full bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E2C18C] backdrop-blur-sm">
                    {room.category}
                  </span>
                </div>

                {/* Room Details (7 cols on desktop) */}
                <div
                  className={`flex flex-col justify-between p-5 md:col-span-7 md:p-6 ${
                    isReversed ? "md:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-2xl font-semibold text-primary transition-colors group-hover:text-accent">
                        {room.name}
                      </h3>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary">
                        Contact for Rates
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-sm leading-6 text-muted">
                      {room.description}
                    </p>

                    {/* Compact Info Row */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-2.5 text-xs font-medium text-foreground/85">
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={14} className="text-accent" />
                        {room.guests}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble size={14} className="text-accent" />
                        {room.bed}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Wifi size={14} className="text-accent" />
                        Free Wi-Fi
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Wind size={14} className="text-accent" />
                        AC / Non-AC
                      </span>
                    </div>

                    {/* Small Feature Checklist */}
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                      {room.features.map((feat) => (
                        <span
                          key={feat}
                          className="inline-flex items-center gap-1 text-xs text-muted"
                        >
                          <Check size={12} className="text-primary" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Actions */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-accent"
                    >
                      <span>Enquire Now</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </Link>

                    <a
                      href="tel:+919903242407"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 font-sans text-sm font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
                    >
                      <Phone size={14} className="text-accent" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
