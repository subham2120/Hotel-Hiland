"use client";

import { useState } from "react";
import { Info, Sparkles } from "lucide-react";

import HeroEditor from "./HeroEditor";
import AboutEditor from "./AboutEditor";

type EditorTab = "HERO" | "ABOUT";

export default function HomePageEditor() {
  const [activeTab, setActiveTab] = useState<EditorTab>("HERO");

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {/* Clean Tab Switcher Only (No Duplicate Heading) */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E4E1D8] pb-4">
        <button
          type="button"
          onClick={() => setActiveTab("HERO")}
          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-sans text-xs font-semibold transition-all duration-300 ${
            activeTab === "HERO"
              ? "bg-[#084C2B] text-white shadow-sm"
              : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
          }`}
        >
          <Sparkles size={14} />
          <span>Hero Section</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("ABOUT")}
          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-sans text-xs font-semibold transition-all duration-300 ${
            activeTab === "ABOUT"
              ? "bg-[#084C2B] text-white shadow-sm"
              : "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#B8955A] hover:text-[#084C2B]"
          }`}
        >
          <Info size={14} />
          <span>About Section</span>
        </button>
      </div>

      {/* Active Editor */}
      <div>{activeTab === "HERO" ? <HeroEditor /> : <AboutEditor />}</div>
    </div>
  );
}
