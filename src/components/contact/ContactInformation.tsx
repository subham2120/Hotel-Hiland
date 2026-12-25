import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactDetails = [
  {
    number: "01",
    icon: MapPin,
    title: "Our Location",
    value: "Opp. Ruby Hospital, Kolkata",
    description: "Rajdanga Main Road, Kolkata, West Bengal",
  },
  {
    number: "02",
    icon: Phone,
    title: "Phone Number",
    value: "Hotel Phone Number",
    description: "Contact us for bookings and enquiries.",
  },
  {
    number: "03",
    icon: Mail,
    title: "Email Address",
    value: "Hotel Email Address",
    description: "Send us your questions and enquiries.",
  },
  {
    number: "04",
    icon: Clock,
    title: "Reception",
    value: "24/7 Front Desk",
    description: "Always available to assist with your stay.",
  },
];

export default function ContactInformation() {
  return (
    <section className="bg-background px-6 py-10 md:py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <div className="mb-2 flex items-center justify-center gap-3">
            <span className="h-[1px] w-7 bg-[#B8955A]/70" />
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8955A]">
              Contact Information
            </p>
            <span className="h-[1px] w-7 bg-[#B8955A]/70" />
          </div>

          <h2 className="font-heading text-3xl font-semibold text-[#084C2B] sm:text-4xl">
            We Would Love to Hear From You
          </h2>

          <p className="mt-2.5 font-sans text-sm leading-6 text-muted">
            Find the right way to connect with Hotel Hiland.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B8955A]/60 hover:shadow-xl"
              >
                {/* Top Gold Accent Bar on Hover */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#B8955A] transition-transform duration-300 group-hover:scale-x-100" />

                {/* Subtle Card Number */}
                <span className="absolute right-4 top-3.5 font-heading text-xs font-semibold text-[#B8955A]/60">
                  {item.number}
                </span>

                {/* Icon Container */}
                <div className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] text-[#084C2B] transition-all duration-300 group-hover:border-[#084C2B] group-hover:bg-[#084C2B] group-hover:text-[#E2C18C]">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <h3 className="font-heading text-xl font-semibold text-[#084C2B]">
                  {item.title}
                </h3>

                <div className="mx-auto my-2.5 h-[1px] w-8 bg-[#B8955A]/60 transition-all duration-300 group-hover:w-14" />

                <p className="font-sans text-sm font-semibold text-foreground">
                  {item.value}
                </p>

                <p className="mt-1.5 font-sans text-xs leading-5 text-muted">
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
