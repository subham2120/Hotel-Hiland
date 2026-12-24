import { Star, Quote, MessageSquarePlus } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Guest Review",
    location: "Hotel Hiland",
    review:
      "Your guest feedback will be displayed here. We look forward to sharing real guest experiences.",
  },
  {
    id: 2,
    name: "Guest Review",
    location: "Hotel Hiland",
    review:
      "This section will highlight genuine experiences shared by guests after their stay.",
  },
  {
    id: 3,
    name: "Guest Review",
    location: "Hotel Hiland",
    review:
      "Real guest reviews will help future visitors learn more about staying at Hotel Hiland.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="border-t border-border bg-background px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Guest Experiences
          </p>

          <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
            What Our Guests Say
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-16 rounded-full bg-accent" />

          <p className="mt-3 font-sans text-sm leading-6 text-muted sm:text-base">
            Guest experiences and feedback are an important part of our
            hospitality journey at Hotel Hiland.
          </p>
        </div>

        {/* 3 Compact Review Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-accent">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        size={15}
                        strokeWidth={1.6}
                        className="transition-colors duration-300 group-hover:fill-accent"
                      />
                    ))}
                  </div>

                  <Quote
                    size={26}
                    strokeWidth={1.5}
                    className="text-accent/40 transition-colors duration-300 group-hover:text-accent"
                  />
                </div>

                <p className="mt-5 font-sans text-sm leading-6 text-muted">
                  &ldquo;{review.review}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                    <MessageSquarePlus size={18} strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold leading-tight text-primary">
                      {review.name}
                    </h3>
                    <p className="font-sans text-xs text-muted">
                      {review.location}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-background px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Upcoming
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
