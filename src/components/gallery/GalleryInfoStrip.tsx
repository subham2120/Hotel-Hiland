import { Images, MapPin, Sparkles } from "lucide-react";

interface GalleryInfoStripProps {
  count: number;
}

export default function GalleryInfoStrip({ count }: GalleryInfoStripProps) {
  return (
    <div className="relative border-t border-white/10 bg-[#084C2B]">
      <div className="bg-black/20 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <Images size={15} className="shrink-0 text-[#E2C18C]" />
            <span>
              {count} Curated {count === 1 ? "Photograph" : "Photographs"}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <MapPin size={14} className="shrink-0 text-[#E2C18C]" />
            <span>Opp. Ruby Hospital, Rajdanga Main Road, Kolkata</span>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-3 text-xs font-medium text-white/90">
            <Sparkles size={14} className="shrink-0 text-[#E2C18C]" />
            <span>Click any photo to view fullscreen</span>
          </div>
        </div>
      </div>
    </div>
  );
}
