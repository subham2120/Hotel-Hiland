import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { Images } from "lucide-react";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryInfoStrip from "@/components/gallery/GalleryInfoStrip";
import GalleryGrid, { GalleryImage } from "@/components/gallery/GalleryGrid";
import GalleryCTA from "@/components/gallery/GalleryCTA";

export const instant = false;

function isValidImageUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://")
  );
}

export default async function GalleryPage() {
  await connection();

  let gallery: GalleryImage[] = [];

  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .maybeSingle();

    if (!error && Array.isArray(data?.content?.gallery)) {
      gallery = data.content.gallery.filter(
        (image: GalleryImage) => isValidImageUrl(image.src) && Boolean(image.title)
      );
    }
  } catch (error) {
    console.error("Gallery page error:", error);
  }

  return (
    <main className="flex-1 bg-background">
      <GalleryHero />

      <GalleryInfoStrip count={gallery.length} />

      <section className="px-6 py-8 md:py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="mb-1 font-sans text-xs font-bold uppercase tracking-[0.25em] text-accent">
              Discover Our Spaces
            </p>
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              Moments at Hotel Hiland
            </h2>
          </div>

          {gallery.length > 0 ? (
            <GalleryGrid images={gallery} />
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-border bg-white px-6 py-20 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-muted">
                <Images size={28} />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-primary">
                Gallery Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-md font-sans text-sm text-muted">
                We are adding photographs of Hotel Hiland. Please visit again
                soon.
              </p>
            </div>
          )}
        </div>
      </section>

      <GalleryCTA />
    </main>
  );
}
