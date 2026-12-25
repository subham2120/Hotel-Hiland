"use client";

import { useEffect, useState } from "react";
import GalleryImage from "@/components/gallery/GalleryImage";
import { createClient } from "@/lib/supabase/client";
import {
  ImagePlus,
  Trash2,
  Upload,
  Loader2,
  Save,
  Star,
  Eye,
} from "lucide-react";

interface GalleryImage {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  storagePath?: string;
  showOnHome: boolean;
}

export default function GalleryManager() {
  const [supabase] = useState(createClient);

  const [images, setImages] = useState<GalleryImage[]>([]);
  const [originalImages, setOriginalImages] = useState<GalleryImage[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadGallery();
  }, []);

  async function loadGallery() {
    setLoading(true);

    const { data, error } = await supabase
      .from("home_page_content")
      .select("content")
      .eq("id", "home")
      .maybeSingle();

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    const gallery = Array.isArray(data?.content?.gallery)
      ? data.content.gallery
      : [];

    setImages(gallery);
    setOriginalImages(gallery);
    if (gallery.length > 0) {
      setSelectedId(gallery[0].id);
    }
    setLoading(false);
  }

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      alert("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be 5MB or less.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
      const storagePath = `gallery/${crypto.randomUUID()}.${extension}`;

      const { error } = await supabase.storage
        .from("hotel-hiland")
        .upload(storagePath, file, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) throw error;

      const { data } = supabase.storage
        .from("hotel-hiland")
        .getPublicUrl(storagePath);

      const newImage: GalleryImage = {
        id: crypto.randomUUID(),
        title: file.name.replace(/\.[^/.]+$/, ""),
        subtitle: "Hotel Hiland",
        src: data.publicUrl,
        storagePath,
        showOnHome: false,
      };

      setImages((previous) => [...previous, newImage]);
      setSelectedId(newImage.id);
    } catch (error) {
      alert(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  function updateImage(
    id: string,
    field: "title" | "subtitle",
    value: string
  ) {
    setImages((previous) =>
      previous.map((image) =>
        image.id === id ? { ...image, [field]: value } : image
      )
    );
  }

  function toggleHomeImage(id: string) {
    const selectedCount = images.filter((image) => image.showOnHome).length;
    const selectedImage = images.find((image) => image.id === id);

    if (!selectedImage) return;

    if (!selectedImage.showOnHome && selectedCount >= 4) {
      alert("You can select a maximum of 4 homepage images.");
      return;
    }

    setImages((previous) =>
      previous.map((image) =>
        image.id === id
          ? { ...image, showOnHome: !image.showOnHome }
          : image
      )
    );
  }

  function deleteImage(id: string) {
    if (!confirm("Are you sure you want to remove this image?")) return;

    setImages((previous) => {
      const updated = previous.filter((image) => image.id !== id);
      if (selectedId === id) {
        setSelectedId(updated.length > 0 ? updated[0].id : null);
      }
      return updated;
    });
  }

  async function saveGallery() {
    setSaving(true);

    try {
      const { data, error: fetchError } = await supabase
        .from("home_page_content")
        .select("content")
        .eq("id", "home")
        .maybeSingle();

      if (fetchError) throw fetchError;

      const updatedContent = {
        ...(data?.content || {}),
        gallery: images,
      };

      const { error } = await supabase
        .from("home_page_content")
        .update({
          content: updatedContent,
          is_published: true,
          updated_at: new Date().toISOString(),
        })
        .eq("id", "home");

      if (error) throw error;

      const removedPaths = originalImages
        .filter((oldImage) => !images.some((image) => image.id === oldImage.id))
        .map((image) => image.storagePath)
        .filter((path): path is string => Boolean(path));

      if (removedPaths.length > 0) {
        const { error: deleteError } = await supabase.storage
          .from("hotel-hiland")
          .remove(removedPaths);

        if (deleteError) {
          console.error("Old image cleanup failed:", deleteError);
          alert(
            "Gallery saved, but some deleted image files could not be removed."
          );
        }
      }

      setOriginalImages(images);
      alert("Gallery saved successfully!");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Unable to save gallery.");
    } finally {
      setSaving(false);
    }
  }

  const selectedCount = images.filter((image) => image.showOnHome).length;
  const activeImage =
    images.find((image) => image.id === selectedId) || images[0] || null;

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#E4E1D8] bg-white py-16 font-sans text-sm text-[#68736B]">
        <Loader2 size={18} className="animate-spin text-[#0B6E3D]" />
        Loading gallery...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-[#B8955A]">
            Website Media
          </p>
          <h2 className="mt-1 font-heading text-3xl font-semibold text-[#084C2B]">
            Gallery Images
          </h2>
          <p className="mt-0.5 font-sans text-xs text-[#68736B] sm:text-sm">
            Click any row to preview the image on the right. Select up to 4 for
            the homepage.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0B6E3D] px-5 py-2.5 font-sans text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#084C2B]">
          {uploading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Upload size={16} />
          )}
          {uploading ? "Uploading..." : "Upload Image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {/* Homepage Selection Counter */}
      <div className="flex items-center justify-between rounded-2xl border border-[#E4E1D8] bg-white px-5 py-3.5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B8955A]/15 text-[#B8955A]">
            <Star size={17} />
          </div>
          <div>
            <p className="font-sans text-sm font-semibold text-[#084C2B]">
              Homepage Selection
            </p>
            <p className="font-sans text-xs text-[#68736B]">
              Selected images will appear in the homepage gallery preview.
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3.5 py-1 font-sans text-xs font-bold ${
            selectedCount === 4
              ? "bg-[#B8955A] text-white"
              : "bg-[#0B6E3D]/10 text-[#0B6E3D]"
          }`}
        >
          {selectedCount} / 4
        </span>
      </div>

      {/* Empty State OR Table + Right Preview Split */}
      {images.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-[#E4E1D8] bg-white py-16 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7F5EF] text-[#68736B]">
            <ImagePlus size={26} />
          </div>
          <p className="font-heading text-xl font-semibold text-[#084C2B]">
            No gallery images yet
          </p>
          <p className="mt-1 font-sans text-xs text-[#68736B]">
            Upload your first hotel photo to get started.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Table View */}
          <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm lg:col-span-8">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E4E1D8] bg-[#F7F5EF] font-sans text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
                    <th className="px-4 py-3.5">Image</th>
                    <th className="px-4 py-3.5">Title &amp; Subtitle</th>
                    <th className="px-4 py-3.5 text-center">Home</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E4E1D8]">
                  {images.map((image) => {
                    const isSelected = activeImage?.id === image.id;

                    return (
                      <tr
                        key={image.id}
                        onClick={() => setSelectedId(image.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-[#0B6E3D]/5"
                            : "hover:bg-[#F7F5EF]/70"
                        }`}
                      >
                        {/* Thumbnail */}
                        <td className="px-4 py-3">
                          <div
                            className={`relative h-14 w-20 overflow-hidden rounded-lg border-2 bg-[#F7F5EF] ${
                              isSelected
                                ? "border-[#B8955A]"
                                : "border-transparent"
                            }`}
                          >
                            <GalleryImage
                              src={image.src}
                              alt={image.title}
                              fill
                              width={320}
                              height={224}
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                        </td>

                        {/* Title & Subtitle Inputs */}
                        <td className="px-4 py-3">
                          <div className="space-y-1.5">
                            <input
                              value={image.title}
                              onClick={(e) => e.stopPropagation()}
                              onFocus={() => setSelectedId(image.id)}
                              onChange={(event) =>
                                updateImage(
                                  image.id,
                                  "title",
                                  event.target.value
                                )
                              }
                              placeholder="Image Title"
                              className="w-full rounded-lg border border-[#E4E1D8] bg-white px-2.5 py-1.5 font-sans text-xs font-semibold text-[#084C2B] outline-none focus:border-[#B8955A]"
                            />
                            <input
                              value={image.subtitle}
                              onClick={(e) => e.stopPropagation()}
                              onFocus={() => setSelectedId(image.id)}
                              onChange={(event) =>
                                updateImage(
                                  image.id,
                                  "subtitle",
                                  event.target.value
                                )
                              }
                              placeholder="Subtitle"
                              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF]/60 px-2.5 py-1 font-sans text-xs text-[#68736B] outline-none focus:border-[#B8955A] focus:bg-white"
                            />
                          </div>
                        </td>

                        {/* Show on Home Checkbox */}
                        <td
                          className="px-4 py-3 text-center"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <label className="inline-flex cursor-pointer flex-col items-center gap-1">
                            <input
                              type="checkbox"
                              checked={image.showOnHome}
                              onChange={() => toggleHomeImage(image.id)}
                              className="h-4 w-4 rounded accent-[#0B6E3D]"
                            />
                            <span
                              className={`font-sans text-[10px] font-semibold ${
                                image.showOnHome
                                  ? "text-[#B8955A]"
                                  : "text-[#68736B]"
                              }`}
                            >
                              {image.showOnHome ? "Shown" : "Hidden"}
                            </span>
                          </label>
                        </td>

                        {/* Delete */}
                        <td
                          className="px-4 py-3 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => deleteImage(image.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 transition-colors hover:bg-red-50"
                            aria-label="Delete image"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT: Sticky Live Preview Panel */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-[#E4E1D8] px-4 py-3">
                <div className="flex items-center gap-2">
                  <Eye size={15} className="text-[#0B6E3D]" />
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#084C2B]">
                    Live Preview
                  </h3>
                </div>

                {activeImage?.showOnHome && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#B8955A] px-2.5 py-0.5 font-sans text-[10px] font-bold uppercase text-white">
                    <Star size={10} className="fill-white" />
                    Home
                  </span>
                )}
              </div>

              {activeImage ? (
                <div>
                  <div className="relative aspect-[4/3] bg-[#F7F5EF]">
                    <GalleryImage
                      src={activeImage.src}
                      alt={activeImage.title}
                      fill
                      width={1200}
                      height={900}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-1.5 p-4">
                    <h4 className="font-heading text-xl font-semibold text-[#084C2B]">
                      {activeImage.title || "Untitled Image"}
                    </h4>
                    <p className="font-sans text-xs text-[#68736B]">
                      {activeImage.subtitle || "Hotel Hiland"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center font-sans text-xs text-[#68736B]">
                  Select an image row to preview
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Save Footer */}
      <div className="flex justify-end border-t border-[#E4E1D8] pt-5">
        <button
          type="button"
          onClick={saveGallery}
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-full bg-[#0B6E3D] px-6 py-3 font-sans text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#084C2B] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {saving ? "Saving..." : "Save Gallery Changes"}
        </button>
      </div>
    </div>
  );
}
