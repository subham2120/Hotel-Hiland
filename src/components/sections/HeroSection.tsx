import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { connection } from "next/server";

interface HeroContent {
  title?: string;
  subtitle?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  backgroundImage?: string;
}

const defaultHero: Required<HeroContent> = {
  title: "Comfort, Elegance & Hospitality",
  subtitle: "Welcome to Hotel Hiland",
  description:
    "Experience a welcoming stay with comfortable accommodation and warm hospitality at Hotel Hiland.",
  buttonText: "Explore Rooms",
  buttonLink: "/rooms",
  backgroundImage: "/images/hotel-hiland-hero.webp.png",
};

export default async function HeroSection() {
  await connection();
  let hero: Required<HeroContent> = defaultHero;

  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .single();

    if (error) {
      console.error("Hero content fetch error:", error);
    } else {
      const content = data?.content as { hero?: HeroContent } | null;
      const savedHero = content?.hero;

      if (savedHero) {
        hero = {
          title: savedHero.title || defaultHero.title,
          subtitle: savedHero.subtitle || defaultHero.subtitle,
          description: savedHero.description || defaultHero.description,
          buttonText: savedHero.buttonText || defaultHero.buttonText,
          buttonLink: savedHero.buttonLink || defaultHero.buttonLink,
          backgroundImage:
            savedHero.backgroundImage || defaultHero.backgroundImage,
        };
      }
    }
  } catch (error) {
    console.error("Hero section error:", error);
  }

  return (
    <section className="relative flex min-h-[480px] items-center overflow-hidden bg-primary md:min-h-[540px]">

      {/* Dynamic Hotel Background Image - niche ka poora part dikhega, upar se cut hoga */}
      <Image
        src={hero.backgroundImage}
        alt="Hotel Hiland exterior and reception"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-bottom origin-bottom scale-110"
      />

      {/* Smooth Left-to-Right Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/15" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 lg:px-8">
        <div className="max-w-2xl">

          {/* Location Pill Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3.5 py-1 backdrop-blur-sm">
            <MapPin size={13} className="text-accent" />
            <span className="text-xs font-medium tracking-wide text-white/95">
              Opp. Ruby Hospital, Kolkata
            </span>
          </div>

          <p className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#E2C18C]">
            {hero.subtitle}
          </p>

          <h1 className="font-heading text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>

          <p className="mt-4 max-w-lg font-sans text-sm leading-6 text-white/85 sm:text-base">
            {hero.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href={hero.buttonLink}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-sans text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
            >
              <span>{hero.buttonText}</span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full border border-white/75 bg-white/10 px-6 py-3 font-sans text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>
          </div>

          {/* Trust Highlights */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-white/85">
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ 24/7 Front Desk
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ Prime Kolkata Location
            </span>
            <span className="rounded-full bg-black/30 px-3 py-1 backdrop-blur-sm">
              ✓ Clean &amp; Cozy Rooms
            </span>
          </div>

        </div>
      </div>

    </section>
  );
}
