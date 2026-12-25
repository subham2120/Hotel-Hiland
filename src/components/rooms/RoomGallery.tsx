"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

interface RoomGalleryProps {
  images: string[];
  roomNumber: string;
}

export default function RoomGallery({
  images,
  roomNumber,
}: RoomGalleryProps) {
  const validImages = images.filter(Boolean);
  const [selectedImage, setSelectedImage] = useState(0);

  if (validImages.length === 0) {
    return (
      <div className="flex h-[350px] flex-col items-center justify-center gap-2 rounded-2xl border border-[#E4E1D8] bg-white text-[#68736B] shadow-sm sm:h-[480px]">
        <ImageOff size={32} className="text-[#B8955A]/70" />
        <p className="font-sans text-sm font-medium">Room photos coming soon</p>
      </div>
    );
  }

  function handlePrev() {
    setSelectedImage((prev) =>
      prev === 0 ? validImages.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setSelectedImage((prev) =>
      prev === validImages.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image Frame */}
      <div className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
        <img
          src={validImages[selectedImage]}
          alt={`Hotel Hiland Room ${roomNumber}`}
          className="h-[350px] w-full object-cover transition-transform duration-500 ease-out sm:h-[480px]"
        />

        {/* Subtle Bottom Gradient */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Image Counter Badge */}
        {validImages.length > 1 && (
          <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-black/55 px-3 py-1 font-sans text-xs font-semibold text-white backdrop-blur-sm">
            {selectedImage + 1} / {validImages.length}
          </span>
        )}

        {/* Prev / Next Controls */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photo"
              className="absolute left-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/90 text-[#084C2B] shadow-md backdrop-blur-sm transition-all hover:bg-[#084C2B] hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photo"
              className="absolute right-3.5 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/90 text-[#084C2B] shadow-md backdrop-blur-sm transition-all hover:bg-[#084C2B] hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Strip */}
      {validImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {validImages.map((image, index) => {
            const isActive = selectedImage === index;

            return (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => setSelectedImage(index)}
                aria-label={`View room photo ${index + 1}`}
                aria-pressed={isActive}
                className={`overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                  isActive
                    ? "border-[#B8955A] ring-2 ring-[#084C2B]/20"
                    : "border-[#E4E1D8] opacity-75 hover:border-[#B8955A]/60 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt={`Room ${roomNumber} photo ${index + 1}`}
                  className="h-20 w-full object-cover sm:h-24"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
