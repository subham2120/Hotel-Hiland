import { Images, MapPin, Sparkles } from "lucide-react";

interface GalleryInfoStripProps {
  count: number;
}

export default function GalleryInfoStrip({ count }: GalleryInfoStripProps) {
  return (
    <div className="border-b border-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-6 py-4 text-xs font-semibold text-[#084C2B] sm:justify-between lg:px-8">
        <span className="inline-flex items-center gap-2">
          <Images size={15} className="text-accent" />
          {count} Curated {count === 1 ? "Photograph" : "Photographs"}
        </span>

        <span className="inline-flex items-center gap-2">
          <MapPin size={15} className="text-accent" />
          Opp. Ruby Hospital, Rajdanga Main Road, Kolkata
        </span>

        <span className="inline-flex items-center gap-2">
          <Sparkles size={15} className="text-accent" />
          Click any photo to view fullscreen
        </span>
      </div>
    </div>
  );
}
