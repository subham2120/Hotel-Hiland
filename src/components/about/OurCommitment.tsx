import { Heart, Sparkles, Smile } from "lucide-react";

const commitments = [
  {
    number: "01",
    icon: Heart,
    title: "Guest Comfort",
    description:
      "We focus on providing a comfortable and welcoming environment for our guests.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Cleanliness",
    description:
      "We value clean and well-maintained spaces for a pleasant stay.",
  },
  {
    number: "03",
    icon: Smile,
    title: "Warm Hospitality",
    description:
      "We believe in treating every guest with courtesy, care and respect.",
  },
];

export default function OurCommitment() {
  return (
    <section className="bg-background px-6 pb-12 pt-10 md:pb-16 md:pt-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="mb-2.5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#B8955A]/70" />
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8955A]">
              Our Commitment
            </p>
            <span className="h-[1px] w-7 bg-[#B8955A]/70" />
          </div>

          <h2 className="font-heading text-3xl font-semibold text-[#084C2B] sm:text-4xl">
            A Comfortable Stay Matters
          </h2>

          <p className="mt-3 font-sans text-sm leading-7 text-muted sm:text-base">
            We understand that a pleasant hotel experience begins with comfort,
            cleanliness, and thoughtful hospitality.
          </p>
        </div>

        {/* Commitment Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B8955A]/60 hover:shadow-xl sm:p-8"
              >
                {/* Top Gold Accent Bar on Hover */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#B8955A] transition-transform duration-300 group-hover:scale-x-100" />

                {/* Subtle Card Number */}
                <span className="absolute right-5 top-4 font-heading text-sm font-semibold text-[#B8955A]/60">
                  {item.number}
                </span>

                {/* Icon Container */}
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] text-[#084C2B] transition-all duration-300 group-hover:border-[#084C2B] group-hover:bg-[#084C2B] group-hover:text-[#E2C18C]">
                  <Icon size={24} strokeWidth={1.7} />
                </div>

                <h3 className="font-heading text-2xl font-semibold text-[#084C2B]">
                  {item.title}
                </h3>

                <div className="mx-auto my-3 h-[1px] w-10 bg-[#B8955A]/60 transition-all duration-300 group-hover:w-16" />

                <p className="font-sans text-sm leading-7 text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
