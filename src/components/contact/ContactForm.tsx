
"use client";

import { useState } from "react";
import { CheckCircle2, Send, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const highlights = [
  "Quick room booking & tariff enquiries",
  "Direct assistance from our Kolkata front desk",
  "Family, medical & business stay support",
];

export default function ContactForm() {
  const supabase = createClient();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setSuccess("");
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name || !email || !phone || !message) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return;
    }

    try {
      setLoading(true);

      const { error: insertError } = await supabase
        .from("contact_messages")
        .insert({
          name,
          email,
          phone,
          message,
        });

      if (insertError) {
        throw insertError;
      }

      setSuccess(
        "Thank you! Your message has been sent successfully. Our team will contact you soon."
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (err) {
      console.error("Contact form submission error:", err);

      setError(
        "Unable to send your message right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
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

        {/* RIGHT: Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] p-6 shadow-sm sm:p-8 lg:col-span-7"
        >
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
                maxLength={100}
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
                maxLength={20}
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
              maxLength={254}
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
              maxLength={3000}
              required
              className="w-full resize-none rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
            />
          </div>

          {/* Success Message */}
          {success && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-green-200 bg-green-50 p-3 text-sm leading-6 text-green-800"
            >
              {success}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#084C2B] px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8955A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <Send
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
