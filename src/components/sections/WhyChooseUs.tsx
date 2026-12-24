import {
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Comfortable Stay",
    description:
      "Clean, peaceful rooms designed to make every guest feel relaxed and at home.",
  },
  {
    icon: HeartHandshake,
    title: "Warm Hospitality",
    description:
      "A friendly and helpful approach so you always feel welcomed during your visit.",
  },
  {
    icon: Sparkles,
    title: "Clean & Maintained",
    description:
      "Neat surroundings and thoughtful care for a pleasant and hygienic experience.",
  },
  {
    icon: Headset,
    title: "24/7 Guest Support",
    description:
      "Round-the-clock assistance for smooth check-in and a convenient stay.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="border-t border-border bg-surface px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            The Hotel Hiland Experience
          </p>

          <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
            Why Choose Hotel Hiland?
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-accent" />

          <p className="mt-3 font-sans text-sm leading-6 text-muted sm:text-base">
            We focus on creating a simple, comfortable, and welcoming experience
            for every guest visiting Kolkata.
          </p>
        </div>

        {/* 4 Compact Cards Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                <h3 className="font-heading text-xl font-semibold text-primary">
                  {feature.title}
                </h3>

                <p className="mt-2 font-sans text-sm leading-6 text-muted">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
