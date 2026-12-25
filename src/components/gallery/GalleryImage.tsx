import Image from "next/image";

interface GalleryImageProps {
  src: string;
  alt: string;
  className: string;
  width: number;
  height: number;
  sizes?: string;
  loading?: "eager" | "lazy";
  preload?: boolean;
  fill?: boolean;
  quality?: number;
}

function isPublicSupabaseImage(src: string): boolean {
  try {
    const url = new URL(src);
    return (
      url.protocol === "https:" &&
      url.hostname.endsWith(".supabase.co") &&
      url.pathname.startsWith("/storage/v1/object/public/hotel-hiland/")
    );
  } catch {
    return false;
  }
}

export default function GalleryImage({
  src,
  alt,
  className,
  width,
  height,
  sizes,
  loading,
  preload,
  fill,
  quality,
}: GalleryImageProps) {
  if (isPublicSupabaseImage(src)) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading ?? (preload ? "eager" : "lazy")}
        decoding="async"
        fetchPriority={preload ? "high" : undefined}
        sizes={sizes}
        className={
          fill ? `absolute inset-0 h-full w-full ${className}` : className
        }
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      {...(!fill ? { width, height } : {})}
      sizes={sizes}
      loading={loading}
      preload={preload}
      fill={fill}
      quality={quality}
      className={className}
    />
  );
}
