"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Please contact Hotel Hiland directly to confirm the current check-in and check-out timings.",
  },
  {
    question: "Are AC and Non-AC rooms available?",
    answer:
      "Yes, Hotel Hiland offers both AC and Non-AC room options across Single and Double Bed rooms. Contact the hotel for availability and rates.",
  },
  {
    question: "Which ID proof is required during check-in?",
    answer:
      "Guests should carry a valid government-issued photo ID. Please confirm accepted documents with the hotel.",
  },
  {
    question: "Are parking, Wi-Fi and room service available?",
    answer:
      "Please contact the hotel directly to confirm the availability of these facilities.",
  },
  {
    question: "How can I enquire about room rates or booking?",
    answer:
      "You can contact Hotel Hiland directly by phone to enquire about room availability and booking rates.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-border bg-surface px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-start gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-12">

        {/* Left Heading + Compact Reception Help Card */}
        <div className="flex flex-col">
          <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            Need Some Help?
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <div className="mt-3 h-[2px] w-16 rounded-full bg-accent" />

          <p className="mt-4 max-w-md font-sans text-sm leading-6 text-muted">
            Find answers to common questions about staying at Hotel Hiland. For
            anything else, feel free to reach out to our reception team.
          </p>

          {/* Compact Support Card to fill left space naturally */}
          <div className="mt-6 rounded-2xl border border-border bg-background p-5 shadow-sm">
            <h3 className="font-heading text-lg font-semibold text-primary">
              Still have a question?
            </h3>
            <p className="mt-1 font-sans text-xs leading-5 text-muted">
              Speak directly with our front desk for room availability, rates, or
              directions.
            </p>

            <div className="mt-4 space-y-2.5 border-y border-border py-3.5 text-xs text-foreground/85">
              <div className="flex items-center gap-2.5">
                <Clock size={14} className="shrink-0 text-accent" />
                <span>24/7 Front Desk Assistance</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin size={14} className="shrink-0 text-accent" />
                <span>Opp. Ruby Hospital, Rajdanga Main Rd, Kolkata</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="tel:+919903242407"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-sans text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
              >
                <Phone size={14} />
                <span>Call 99032 42407</span>
              </a>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2.5 font-sans text-xs font-semibold text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <span>Contact Us</span>
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Compact Rounded Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-accent/60 bg-background shadow-sm"
                    : "border-border bg-background hover:border-accent/40"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-sans text-sm font-semibold text-primary sm:text-base">
                    {faq.question}
                  </span>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                      isOpen
                        ? "bg-primary text-white"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-border px-5 py-3.5">
                    <p className="font-sans text-sm leading-6 text-muted">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
