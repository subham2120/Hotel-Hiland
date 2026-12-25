"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  MessageCircle,
  X,
  Bot,
  Sparkles,
  Send,
  RotateCcw,
  Phone,
  MapPin,
} from "lucide-react";

const WHATSAPP_NUMBER = "918420121106"; // Yahan apna 10-digit WhatsApp number daalo (bina +, space ke)
const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Hello Hotel Hiland, I would like to enquire about room availability."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEFAULT_MSG}`;

interface ChatMessage {
  id: number;
  sender: "bot" | "user";
  text: string;
}

const initialGreeting: ChatMessage = {
  id: 1,
  sender: "bot",
  text: "Namaste! Welcome to Hotel Hiland, Kolkata. Aap rooms, location, check-in timing ya booking ke baare me pooch sakte hain.",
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
    return "Hotel Hiland Rajdanga Main Road, Opposite Ruby Hospital, Kolkata me स्थित hai. Exact directions ke liye neeche WhatsApp button se message kar sakte hain.";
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
    return "Rooms dekhne ke liye hamara Rooms page visit karein, ya instant availability confirm karne ke liye neeche 'Chat on WhatsApp' par tap karein.";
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
    return "Room rates room type aur dates ke hisaab se change hote hain. Best available rate ke liye apne dates WhatsApp par share karein.";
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
    return "Hamara front desk 24/7 open rehta hai. Early check-in ya late check-out request ke liye please reception se WhatsApp par confirm kar lein.";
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
    return "Aap seedha neeche diye gaye WhatsApp button se hamare front desk se baat kar sakte hain, ya Contact page par enquiry form submit kar sakte hain.";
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
    return "Hotel Hiland me clean AC rooms, comfortable stay aur 24/7 front desk support milta hai. Kisi specific facility ke liye reception se confirm kar sakte hain.";
  }

  // Greetings
  if (
    q.includes("hi") ||
    q.includes("hello") ||
    q.includes("hey") ||
    q.includes("namaste") ||
    q.includes("hii")
  ) {
    return "Hello! Welcome to Hotel Hiland. Main aapki kya madad kar sakta hoon?";
  }

  // Thanks
  if (q.includes("thank") || q.includes("shukriya") || q.includes("dhanyawad")) {
    return "You're welcome! Hotel Hiland se sampark karne ke liye dhanyawad. Aapka din shubh ho!";
  }

  return "Dhanyawad aapke message ke liye! Detailed help aur instant reply ke liye neeche 'Chat on WhatsApp' button par click karein.";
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

  // Admin routes par hide rahega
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

    // Subtle typing feel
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
      {/* Floating Buttons (Mobile Bottom Nav se upar) */}
      <div className="fixed bottom-20 right-4 z-50 flex flex-col items-center gap-2.5 md:bottom-5 md:right-5 md:gap-3">
        {/* WhatsApp */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Hotel Hiland on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl md:h-13 md:w-13"
        >
          <MessageCircle size={24} />
        </a>

        {/* Chatbot Toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8955A]/45 bg-[#084C2B] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#B8955A] hover:shadow-xl md:h-13 md:w-13"
        >
          {isOpen ? <X size={22} /> : <Bot size={24} />}
        </button>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-36 right-4 z-50 flex h-[500px] w-[calc(100%-32px)] max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-2xl md:bottom-24 md:right-5 md:h-[520px]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#B8955A]/30 bg-[#084C2B] px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#E2C18C]/40 bg-white/10 text-[#E2C18C]">
                <Bot size={20} />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#084C2B] bg-[#25D366]" />
              </div>

              <div>
                <h3 className="font-heading text-base font-semibold leading-tight">
                  Hotel Hiland Assistant
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[#E2C18C]">
                  <Sparkles size={10} />
                  <span>Online • Instant Help</span>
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
                <MessageCircle size={13} />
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
