import {
  Clock,
  IdCard,
  PhoneCall,
  CalendarCheck,
} from "lucide-react";

const policies = [
  {
    icon: Clock,
    title: "Check-in & Check-out",
    description:
      "Please contact the hotel to confirm current check-in and check-out timings.",
  },
  {
    icon: IdCard,
    title: "Valid Government ID",
    description:
      "Guests should carry valid government-issued photo identification during check-in.",
  },
  {
    icon: PhoneCall,
    title: "Direct Booking Support",
    description:
      "Reach out directly for room availability, best rates, and booking enquiries.",
  },
  {
    icon: CalendarCheck,
    title: "Booking Confirmation",
    description:
      "Confirm your room availability and reservation details with the front desk.",
  },
];

export default function PoliciesSection() {
  return (
    <section className="border-t border-border bg-background px-6 py-12 md:py-14 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-8 text-center">
          <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Before Your Visit
          </p>

          <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
            Guest Information &amp; Policies
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-accent" />
        </div>

        {/* 4 Compact Rounded Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {policies.map((policy) => {
            const Icon = policy.icon;

            return (
              <div
                key={policy.title}
                className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold leading-snug text-primary">
                    {policy.title}
                  </h3>

                  <p className="mt-1.5 font-sans text-xs leading-5 text-muted">
                    {policy.description}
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
