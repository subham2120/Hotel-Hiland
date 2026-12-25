"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

const highlights = [
  "Quick room booking & tariff enquiries",
  "Direct assistance from our Kolkata front desk",
  "Family, medical & business stay support",
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    alert("Form UI ready! Backend integration is pending.");
  }

  return (
    <section className="border-t border-[#E4E1D8] bg-white px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: Editorial Intro */}
        <div className="lg:col-span-5">
          <div className="mb-2.5 flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#B8955A]/80" />
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.28em] text-[#B8955A]">
              Send Us a Message
            </p>
          </div>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-[#084C2B] sm:text-4xl lg:text-[42px]">
            Let&rsquo;s Talk About Your Stay
          </h2>

          <p className="mt-4 max-w-md font-sans text-sm leading-7 text-muted sm:text-base">
            Have a question, need assistance, or want to know more about our
            rooms? Fill out the form and share your enquiry with our team.
          </p>

          <ul className="mt-6 space-y-3 border-t border-[#E4E1D8] pt-5">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 font-sans text-sm font-medium text-[#202923]"
              >
                <CheckCircle2
                  size={16}
                  className="shrink-0 text-[#B8955A]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 h-[2px] w-14 bg-[#B8955A]" />
        </div>

        {/* RIGHT: Styled Form Card */}
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
          {/* Subtle Top Gold Accent Bar */}
          <div className="absolute inset-x-0 top-0 h-1 bg-[#B8955A]" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label
              htmlFor="email"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
            />
          </div>

          <div className="mt-4">
            <label
              htmlFor="message"
              className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
            >
              Your Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows={4}
              required
              className="w-full resize-none rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
            />
          </div>

          <button
            type="submit"
            className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#084C2B] px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8955A]"
          >
            <span>Send Message</span>
            <Send
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </button>
        </form>
      </div>
    </section>
  );
}
