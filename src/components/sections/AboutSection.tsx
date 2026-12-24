import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Sparkles } from "lucide-react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface AboutContent {
  title?: string;
  description?: string;
  secondDescription?: string;
  highlight1?: string;
  highlight2?: string;
  highlight3?: string;
  image?: string;
}

const defaultAbout: Required<AboutContent> = {
  title: "A Welcoming Stay, A Memorable Experience",
  description:
    "Located on Rajdanga Main Road opposite Ruby Hospital, Hotel Hiland brings together comfort, cleanliness, and warm hospitality. We aim to make every guest feel at home in a peaceful and convenient setting in Kolkata.",
  secondDescription:
    "Whether you are visiting with family, for medical travel, or on a business trip, our team is ready to make your stay smooth and comfortable.",
  highlight1: "24/7 Front Desk",
  highlight2: "Opp. Ruby Hospital",
  highlight3: "Clean & Cozy Rooms",
  image: "/images/about-hotel.png",
};

function getSafeImageUrl(url?: string): string {
  if (!url || !url.trim()) return defaultAbout.image;
  const trimmed = url.trim();
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://")
  ) {
    return trimmed;
  }
  return defaultAbout.image;
}

export default async function AboutSection() {
  await connection();

  let about: Required<AboutContent> = defaultAbout;

  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .maybeSingle();

    if (error) {
      console.error("About content fetch error:", error);
    } else if (data?.content) {
      const content = data.content as { about?: AboutContent };
      const savedAbout = content?.about;

      if (savedAbout) {
        about = {
          title: savedAbout.title || defaultAbout.title,
          description: savedAbout.description || defaultAbout.description,
          secondDescription:
            savedAbout.secondDescription || defaultAbout.secondDescription,
          highlight1: savedAbout.highlight1 || defaultAbout.highlight1,
          highlight2: savedAbout.highlight2 || defaultAbout.highlight2,
          highlight3: savedAbout.highlight3 || defaultAbout.highlight3,
          image: getSafeImageUrl(savedAbout.image),
        };
      }
    }
  } catch (error) {
    console.error("About section error:", error);
  }

  return (
    <section className="bg-background px-6 py-14 md:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Left Content */}
        <div>
          <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
            About Hotel Hiland
          </p>

          <h2 className="font-heading text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-[42px]">
            {about.title}
          </h2>

          <p className="mt-5 max-w-xl font-sans text-sm leading-7 text-muted sm:text-base">
            {about.description}
          </p>

          <p className="mt-3 max-w-xl font-sans text-sm leading-7 text-muted sm:text-base">
            {about.secondDescription}
          </p>

          {/* Compact Highlights */}
          <div className="mt-6 grid grid-cols-1 gap-3 border-y border-border py-4 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Clock size={16} className="shrink-0 text-accent" />
              <span>{about.highlight1}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <MapPin size={16} className="shrink-0 text-accent" />
              <span>{about.highlight2}</span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <Sparkles size={16} className="shrink-0 text-accent" />
              <span>{about.highlight3}</span>
            </div>
          </div>

          <Link
            href="/about"
            className="group mt-7 inline-flex items-center gap-2.5 border-b-2 border-accent pb-1.5 font-sans text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            <span>Discover More</span>

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Right Hotel Image with Smooth Hover */}
        <div className="relative mx-auto w-full max-w-lg md:max-w-none">
          {/* Subtle decorative gold border frame behind image */}
          <div className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-2xl border-2 border-accent/40 sm:block" />

          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary/10 shadow-lg">
            <Image
              src={about.image}
              alt="Hotel Hiland interior and hospitality"
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle dark hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

            {/* Clean Bottom Caption Badge */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/20 bg-black/40 px-4 py-3 text-white backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2C18C]">
                  Hotel Hiland
                </p>

                <p className="text-sm font-medium">
                  Rajdanga Main Road, Kolkata
                </p>
              </div>

              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
