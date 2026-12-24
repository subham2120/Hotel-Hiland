import {
  Wifi,
  Wind,
  Clock,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

const highlights = [
  {
    icon: MapPin,
    title: "Prime Location",
    description:
      "Located on Rajdanga Main Road, right opposite Ruby Hospital in Kolkata.",
  },
  {
    icon: Clock,
    title: "24/7 Front Desk",
    description:
      "Round-the-clock reception support for smooth check-in and guest assistance.",
  },
  {
    icon: Wind,
    title: "AC & Non-AC Rooms",
    description:
      "Choose clean double bed rooms suited to your comfort and budget.",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    description:
      "Stay connected throughout your visit for work, family calls, or travel plans.",
  },
  {
    icon: Sparkles,
    title: "Clean & Peaceful",
    description:
      "Neat, well-maintained rooms designed for a calm and restful stay.",
  },
  {
    icon: UtensilsCrossed,
    title: "In-House Dining",
    description:
      "Convenient dining space and room service available for our guests.",
  },
];

export default function HighlightsSection() {
  return (
    <section className="border-y border-border bg-surface px-6 py-14 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Why Stay With Us
          </p>
          <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
            Comfort &amp; Essential Facilities
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-accent" />
        </div>

        {/* 6 Clean Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex items-start gap-4 rounded-xl border border-border bg-background p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} />
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
