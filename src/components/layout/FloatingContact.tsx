"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  Sparkles,
  Send,
  RotateCcw,
  Phone,
} from "lucide-react";

const WHATSAPP_NUMBER = "918420121106";
const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Hello Hotel Hiland, I would like to enquire about room availability."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`;

function WhatsAppIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.78 14.01c-.24.67-1.39 1.28-1.92 1.36-.49.07-1.12.1-1.8-.11-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.14-4.88-4.33-.14-.19-1.16-1.55-1.16-2.95 0-1.4.73-2.09.99-2.37.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.57.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.15.31-.29.47-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.28.75 1.24 1.61 2.01 1.11.99 2.04 1.29 2.33 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.69-.17 1.36Z" />
    </svg>
  );
}

// Clean ChatGPT-style AI Knot Icon
function ChatbotIcon({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="hiland-bot-grad" x1="12" y1="8" x2="52" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#16A34A" />
          <stop offset="100%" stopColor="#084C2B" />
        </linearGradient>
        <linearGradient id="hiland-bot-highlight" x1="32" y1="14" x2="32" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Antenna */}
      <rect x="30" y="9" width="4" height="7" rx="2" fill="url(#hiland-bot-grad)" />
      <circle cx="32" cy="7.5" r="4" fill="#16A34A" />
      <circle cx="30.8" cy="6.2" r="1.2" fill="#FFFFFF" fillOpacity="0.6" />

      {/* Side Ears */}
      <rect x="7" y="25" width="6" height="12" rx="3" fill="url(#hiland-bot-grad)" />
      <rect x="51" y="25" width="6" height="12" rx="3" fill="url(#hiland-bot-grad)" />

      {/* Speech-Bubble Head */}
      <path
        d="M19 16H45C49.4183 16 53 19.5817 53 24V39C53 43.4183 49.4183 47 45 47H31L22.5 55.2C21.2 56.45 19 55.53 19 53.72V47C14.5817 47 11 43.4183 11 39V24C11 19.5817 14.5817 16 19 16Z"
        fill="url(#hiland-bot-grad)"
        stroke="#E2C18C"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />

      {/* Subtle Gloss Highlight */}
      <path
        d="M19 17.5H45C48.59 17.5 51.5 20.41 51.5 24V27H12.5V24C12.5 20.41 15.41 17.5 19 17.5Z"
        fill="url(#hiland-bot-highlight)"
      />

      {/* Eyes */}
      <circle cx="24.5" cy="29.5" r="3.2" fill="#FFFFFF" />
      <circle cx="39.5" cy="29.5" r="3.2" fill="#FFFFFF" />

      {/* Smile */}
      <path
        d="M23.5 36.5C25.5 40.5 38.5 40.5 40.5 36.5"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}



interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

const initialGreeting: ChatMessage = {
  id: 1,
  sender: "bot",
  text: "Welcome to Hotel Hiland, Kolkata. How may I assist you today? Feel free to ask about rooms, location, check-in timings, or booking.",
};

const quickChips = [
  "Location & Directions",
  "Room Booking & Tariff",
  "Check-in / Check-out",
  "Contact Reception",
];

function getSmartReply(input: string): string {
  const q = input.toLowerCase();

  // Location / Address
  if (
    q.includes("location") ||
    q.includes("address") ||
    q.includes("where") ||
    q.includes("kaha") ||
    q.includes("kahan") ||
    q.includes("ruby") ||
    q.includes("direction") ||
    q.includes("map")
  ) {
    return "Hotel Hiland is located on Rajdanga Main Road, Opposite Ruby Hospital, Kolkata. Tap 'Chat on WhatsApp' below for exact directions.";
  }

  // Booking / Rooms
  if (
    q.includes("room") ||
    q.includes("book") ||
    q.includes("available") ||
    q.includes("availability") ||
    q.includes("stay") ||
    q.includes("kamra")
  ) {
    return "Please visit our Rooms page to explore available options, or tap 'Chat on WhatsApp' below to confirm instant availability.";
  }

  // Price / Tariff
  if (
    q.includes("price") ||
    q.includes("rate") ||
    q.includes("tariff") ||
    q.includes("cost") ||
    q.includes("charge") ||
    q.includes("kitna") ||
    q.includes("rent")
  ) {
    return "Room rates vary by room category and travel dates. Share your dates on WhatsApp below to get the best available tariff.";
  }

  // Check-in / Check-out / Reception
  if (
    q.includes("time") ||
    q.includes("check") ||
    q.includes("reception") ||
    q.includes("open") ||
    q.includes("24") ||
    q.includes("late") ||
    q.includes("early")
  ) {
    return "Our front desk is open 24/7. For early check-in or late check-out requests, please confirm with reception on WhatsApp.";
  }

  // Contact / Phone / WhatsApp
  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("call") ||
    q.includes("number") ||
    q.includes("whatsapp") ||
    q.includes("baat")
  ) {
    return "You can message our front desk directly using the WhatsApp button below, or submit an enquiry through our Contact page.";
  }

  // Amenities (WiFi / AC / Parking / Food)
  if (
    q.includes("wifi") ||
    q.includes("wi-fi") ||
    q.includes("ac") ||
    q.includes("parking") ||
    q.includes("food") ||
    q.includes("amenity") ||
    q.includes("amenities") ||
    q.includes("facility")
  ) {
    return "Hotel Hiland offers clean AC and Non-AC rooms, a comfortable stay, and 24/7 front desk support. Please contact reception to confirm specific facilities.";
  }

  // Greetings
  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("namaste") ||
    q.includes("hii")
  ) {
    return "Hello! Welcome to Hotel Hiland. How can I help you today?";
  }

  // Thanks
  if (q.includes("thank") || q.includes("shukriya") || q.includes("dhanyawad")) {
    return "You're welcome! Thank you for contacting Hotel Hiland. Have a wonderful day!";
  }

  return "Thank you for your message! For detailed assistance and an instant reply, please click 'Chat on WhatsApp' below.";
}

export default function FloatingContact() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([initialGreeting]);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsOpen(false);
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Hide on admin routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const now = Date.now();
    setMessages((prev) => [...prev, { id: now, sender: "user", text: trimmed }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = getSmartReply(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), sender: "bot", text: reply },
      ]);
      setIsTyping(false);
    }, 450);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    sendMessage(input);
  }

  function handleReset() {
    setMessages([initialGreeting]);
    setInput("");
    setIsTyping(false);
  }

  return (
    <>
      {/* Floating Buttons (above mobile bottom nav) */}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col items-center gap-2.5 md:bottom-5 md:right-5 md:gap-3">
        {/* WhatsApp */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Hotel Hiland on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:h-13 md:w-13"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>

        {/* AI Assistant Toggle (ChatGPT-style Icon) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close chatbot" : "Open Hotel Hiland Assistant"}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#084C2B]/20 bg-white text-[#084C2B] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:h-13 md:w-13"
        >
          {isOpen ? <X size={22} /> : <ChatbotIcon className="h-8 w-8" />}
        </button>

      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-36 right-4 z-50 flex h-[500px] w-[calc(100%-32px)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-2xl md:bottom-24 md:right-5 md:h-[520px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#B8955A]/30 bg-[#084C2B] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E2C18C]/40 bg-white/10 text-[#E2C18C]">
                {isOpen ? (
                  <X size={22} />
                ) : (
                  <Sparkles size={24} strokeWidth={1.8} />
                )}

                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#084C2B] bg-[#25D366]" />
              </div>

              <div>
                <h3 className="font-heading text-base font-semibold leading-tight">
                  Hotel Hiland Assistant
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#E2C18C]">
                  <Sparkles size={10} />
                  <span>AI Assistant • Online</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset chat"
                aria-label="Reset chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                <RotateCcw size={15} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F5EF] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.sender === "user"
                    ? "ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-none bg-[#084C2B] px-3.5 py-2.5 text-xs leading-5 text-white shadow-sm sm:text-sm"
                    : "max-w-[88%] rounded-2xl rounded-tl-none border border-[#E4E1D8] bg-white px-3.5 py-2.5 text-xs leading-5 text-[#202923] shadow-sm sm:text-sm"
                }
              >
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div className="w-fit rounded-2xl rounded-tl-none border border-[#E4E1D8] bg-white px-4 py-2.5 text-xs text-[#084C2B] shadow-sm">
                <span className="inline-flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#B8955A]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#B8955A] [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#B8955A] [animation-delay:240ms]" />
                </span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Quick Chips */}
          <div className="border-t border-[#E4E1D8] bg-white px-3 py-2">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 rounded-full border border-[#E4E1D8] bg-[#F7F5EF] px-3 py-1 text-[11px] font-medium text-[#084C2B] transition-colors hover:border-[#B8955A] hover:bg-white"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Input + WhatsApp CTA */}
          <div className="border-t border-[#E4E1D8] bg-[#F7F5EF]/80 p-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 rounded-full border border-[#E4E1D8] bg-white px-4 py-2 text-xs text-[#202923] outline-none transition-colors focus:border-[#B8955A] sm:text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#084C2B] text-white transition-colors hover:bg-[#B8955A]"
              >
                <Send size={15} />
              </button>
            </form>

            <div className="mt-2 flex items-center gap-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#25D366] py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href="/contact"
                className="flex items-center justify-center gap-1 rounded-full border border-[#084C2B]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#084C2B] transition-colors hover:border-[#B8955A]"
              >
                <Phone size={12} />
                <span>Contact</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
