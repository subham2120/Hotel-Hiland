"use client";

import { useEffect, useState } from "react";
import GalleryImage from "@/components/gallery/GalleryImage";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

export interface GalleryImage {
  id: string;
  title: string;
  subtitle: string;
  src: string;
}

export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeImage = activeIndex !== null ? images[activeIndex] : null;

  function showPrev() {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? images.length - 1 : prev - 1;
    });
  }

  function showNext() {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return prev === images.length - 1 ? 0 : prev + 1;
    });
  }

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : prev === 0 ? images.length - 1 : prev - 1
        );
      }
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : prev === images.length - 1 ? 0 : prev + 1
        );
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <>
      {/* Clean Balanced Gallery Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/70 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {/* Clean Unobstructed Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-primary/10">
              <GalleryImage
                src={image.src}
                alt={image.title}
                fill
                width={1200}
                height={900}
                preload={index === 0}
                loading={index === 0 ? undefined : "lazy"}
                quality={75}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Subtle View Pill (Always visible for easy discovery) */}
              <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-sans text-[11px] font-medium text-white backdrop-blur-sm transition-colors group-hover:bg-[#084C2B]">
                <Maximize2 size={12} />
                <span>View</span>
              </div>
            </div>

            {/* Clear Caption Below Image */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                  {image.subtitle || "Hotel Hiland"}
                </p>
                <h3 className="mt-1 font-heading text-xl font-semibold text-primary transition-colors group-hover:text-accent">
                  {image.title}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal with Thumbnail Strip */}
      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 p-4 backdrop-blur-md sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-[#E2C18C]">
                {activeImage.subtitle || "Hotel Hiland"}
              </p>
              <h3 className="font-heading text-lg font-semibold sm:text-2xl">
                {activeImage.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1 font-sans text-xs font-semibold tracking-wider">
                {activeIndex + 1} / {images.length}
              </span>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close preview"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:border-[#B8955A] hover:bg-[#B8955A]"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Center Image Viewer + Arrows */}
          <div
            className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-all hover:border-[#B8955A] hover:bg-[#B8955A] sm:left-2"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className="relative h-[58vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-black/40 sm:h-[64vh]">
              <GalleryImage
                src={activeImage.src}
                alt={activeImage.title}
                fill
                width={1920}
                height={1080}
                loading="eager"
                quality={85}
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {images.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-sm transition-all hover:border-[#B8955A] hover:bg-[#B8955A] sm:right-2"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {/* Bottom Thumbnail Strip */}
          {images.length > 1 && (
            <div
              className="mx-auto flex w-full max-w-4xl justify-center gap-2.5 overflow-x-auto pb-1"
              onClick={(e) => e.stopPropagation()}
            >
              {images.map((thumb, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      isCurrent
                        ? "border-[#E2C18C] opacity-100 scale-105"
                        : "border-transparent opacity-50 hover:opacity-90"
                    }`}
                  >
                    <GalleryImage
                      src={thumb.src}
                      alt={thumb.title}
                      fill
                      width={320}
                      height={224}
                      quality={60}
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </>
  );
}
