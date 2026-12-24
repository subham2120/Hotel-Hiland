import Link from "next/link";
import {
  MapPin,
  Phone,
  Navigation,
  Hospital,
  ShoppingBag,
  TrainFront,
  Building2,
} from "lucide-react";

const nearbyPlaces = [
  {
    icon: Hospital,
    name: "Ruby General Hospital",
    distance: "Opposite the hotel",
  },
  {
    icon: ShoppingBag,
    name: "Acropolis Mall",
    distance: "Approx. 400 m",
  },
  {
    icon: Building2,
    name: "EM Bypass",
    distance: "Nearby",
  },
  {
    icon: TrainFront,
    name: "Kasba",
    distance: "Nearby locality",
  },
];

export default function LocationSection() {
  const address =
    "558, Rajdanga Main Road, Opposite Ruby Hospital, Kolkata, West Bengal 700107";

  const mapUrl =
    "https://www.google.com/maps?q=Hotel+Hiland+Inn+558+Rajdanga+Main+Road+Kolkata&output=embed";

  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=Hotel+Hiland+Inn+558+Rajdanga+Main+Road+Kolkata";

  return (
    <section className="border-t border-border bg-surface px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
              Find Us Easily
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Our Location
            </h2>

            <p className="mt-2 max-w-xl font-sans text-sm leading-6 text-muted sm:text-base">
              Conveniently located opposite Ruby Hospital on Rajdanga Main Road,
              Kolkata.
            </p>
          </div>

          <Link
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-accent pb-1 font-sans text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            <span>Open in Google Maps</span>
            <Navigation
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Map + Info Card */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">

          {/* Google Map (7 cols on desktop) */}
          <div className="min-h-[320px] overflow-hidden rounded-2xl border border-border bg-background shadow-sm lg:col-span-7 lg:min-h-[420px]">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "360px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Hotel Hiland Location Map"
              allowFullScreen
            />
          </div>

          {/* Hotel Information Card (5 cols on desktop) */}
          <div className="flex flex-col justify-between rounded-2xl border border-border bg-background p-6 shadow-sm lg:col-span-5">
            <div>
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin size={20} />
                </div>

                <div>
                  <h3 className="font-heading text-xl font-semibold text-primary">
                    Hotel Hiland
                  </h3>
                  <p className="mt-1 font-sans text-sm leading-6 text-muted">
                    {address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="mt-5 flex items-center gap-4 border-t border-border pt-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone size={19} />
                </div>

                <div>
                  <p className="font-sans text-xs text-muted">
                    Call for enquiries
                  </p>
                  <a
                    href="tel:+913324415540"
                    className="mt-0.5 block font-sans text-base font-semibold text-primary transition-colors hover:text-accent"
                  >
                    +91 33 2441 5540
                  </a>
                </div>
              </div>

              {/* Nearby Places */}
              <div className="mt-5 border-t border-border pt-5">
                <h3 className="mb-3.5 font-heading text-xl font-semibold text-primary">
                  Nearby Landmarks
                </h3>

                <div className="space-y-3">
                  {nearbyPlaces.map((place) => {
                    const Icon = place.icon;

                    return (
                      <div
                        key={place.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-surface px-3.5 py-2.5 transition-colors hover:border-accent/50"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon size={16} className="shrink-0 text-accent" />
                          <span className="font-sans text-xs font-medium text-foreground sm:text-sm">
                            {place.name}
                          </span>
                        </div>

                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 font-sans text-[11px] font-medium text-primary">
                          {place.distance}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Directions Button */}
            <Link
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              <span>Get Directions</span>
              <Navigation
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
