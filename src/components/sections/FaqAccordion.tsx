"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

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

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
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
  );
}
