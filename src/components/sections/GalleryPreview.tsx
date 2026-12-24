import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface GalleryImage {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  showOnHome: boolean;
}

const defaultImages: GalleryImage[] = [
  {
    id: "1",
    title: "Hotel Exterior",
    subtitle: "Opp. Ruby Hospital",
    src: "/images/gallery/exterior.jpeg",
    showOnHome: true,
  },
  {
    id: "2",
    title: "Hotel Interior",
    subtitle: "Lobby & Reception",
    src: "/images/gallery/interior.jpeg",
    showOnHome: true,
  },
  {
    id: "3",
    title: "Room View",
    subtitle: "Clean & Comfortable",
    src: "/images/gallery/room.jpeg",
    showOnHome: true,
  },
  {
    id: "4",
    title: "Dining Area",
    subtitle: "In-House Space",
    src: "/images/gallery/experience.jpeg",
    showOnHome: true,
  },
];

function isValidImageUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://")
  );
}

export default async function GalleryPreview() {
  await connection();

  let galleryImages: GalleryImage[] = defaultImages;

  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .maybeSingle();

    if (error) {
      console.error("Gallery preview fetch error:", error);
    } else if (Array.isArray(data?.content?.gallery)) {
      const savedGallery = data.content.gallery as GalleryImage[];
      const homeImages = savedGallery
        .filter(
          (image) =>
            image.showOnHome === true &&
            isValidImageUrl(image.src) &&
            Boolean(image.title)
        )
        .slice(0, 4);

      if (homeImages.length > 0) {
        galleryImages = homeImages;
      } else {
        galleryImages = [];
      }
    }
  } catch (error) {
    console.error("Gallery preview error:", error);
  }

  return (
    <section className="border-t border-border bg-background px-6 py-12 md:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 font-sans text-xs font-bold uppercase tracking-[0.28em] text-accent">
              Our Gallery
            </p>

            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              A Glimpse of Hotel Hiland
            </h2>

            <p className="mt-2 max-w-xl font-sans text-sm leading-6 text-muted sm:text-base">
              Explore the spaces and welcoming environment of Hotel Hiland
              through our gallery.
            </p>
          </div>

          <Link
            href="/gallery"
            className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-accent pb-1 font-sans text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            <span>View Full Gallery</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {galleryImages.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image) => (
              <Link
                key={image.id}
                href="/gallery"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-primary/10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg sm:aspect-[3/4]"
              >
                <Image
                  src={image.src}
                  alt={image.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-300 group-hover:from-black/85" />

                <div className="absolute inset-x-0 bottom-0 p-5 transition-transform duration-300 group-hover:-translate-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E2C18C]">
                    {image.subtitle}
                  </p>

                  <h3 className="mt-1 font-heading text-xl font-semibold text-white">
                    {image.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-border bg-white py-10 text-center text-sm text-muted">
            Gallery images will be available soon.
          </p>
        )}
      </div>
    </section>
  );
}
