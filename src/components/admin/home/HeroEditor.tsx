
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface HeroForm {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
}

export default function HeroEditor() {
  const [form, setForm] = useState<HeroForm>({
    title: "",
    subtitle: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    backgroundImage: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadHeroContent() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("home_page_content")
          .select("content")
          .eq("id", "home")
          .single();

        if (error) throw error;

        const hero = data?.content?.hero;

        if (hero) {
          setForm({
            title: hero.title || "",
            subtitle: hero.subtitle || "",
            description: hero.description || "",
            buttonText: hero.buttonText || "",
            buttonLink: hero.buttonLink || "",
            backgroundImage: hero.backgroundImage || "",
          });
        }
      } catch (error) {
        console.error("Hero loading error:", error);
        alert("Unable to load Hero content.");
      } finally {
        setLoading(false);
      }
    }

    loadHeroContent();
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function uploadHeroImage() {
    if (!imageFile) {
      alert("Please select an image first.");
      return;
    }

    try {
      setUploading(true);

      const supabase = createClient();

      const fileExt = imageFile.name.split(".").pop()?.toLowerCase();

      if (!fileExt || !["png", "jpg", "jpeg", "webp"].includes(fileExt)) {
        alert("Please select a valid image.");
        return;
      }

      const fileName = `hero-${Date.now()}.${fileExt}`;
      const filePath = `home/${fileName}`;

      const { error } = await supabase.storage
        .from("hotel-hiland")
        .upload(filePath, imageFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (error) throw error;

      const { data } = supabase.storage
        .from("hotel-hiland")
        .getPublicUrl(filePath);

      setForm((prev) => ({
        ...prev,
        backgroundImage: data.publicUrl,
      }));

      setImageFile(null);

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImagePreview("");

      alert("Hero image uploaded successfully!");
    } catch (error) {
      console.error("Hero image upload error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
    }
  }

  async function saveHeroContent() {
    try {
      setSaving(true);

      const supabase = createClient();

      const { data, error: fetchError } = await supabase
        .from("home_page_content")
        .select("content")
        .eq("id", "home")
        .single();

      if (fetchError) throw fetchError;

      const updatedContent = {
        ...(data.content || {}),
        hero: form,
      };

      const { error } = await supabase
        .from("home_page_content")
        .update({
          content: updatedContent,
          updated_at: new Date().toISOString(),
        })
        .eq("id", "home");

      if (error) throw error;

      alert("Hero content saved successfully!");
    } catch (error) {
      console.error("Hero save error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to save Hero content."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-[#E4E1D8] bg-white p-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
          Hero Section
        </h2>

        <p className="mt-0.5 text-sm text-[#68736B]">
          Manage your homepage hero content.
        </p>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-[#68736B]">
          Loading Hero content...
        </p>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#202923]">
                Title
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
                placeholder="Welcome to Hotel Hiland"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#202923]">
                Subtitle
              </label>

              <input
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
                placeholder="Your comfortable stay in Kolkata"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              Description
            </label>

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
              placeholder="Enter hero description"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#202923]">
                Button Text
              </label>

              <input
                name="buttonText"
                value={form.buttonText}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
                placeholder="Explore Rooms"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#202923]">
                Button Link
              </label>

              <input
                name="buttonLink"
                value={form.buttonLink}
                onChange={handleChange}
                className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
                placeholder="/rooms"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              Hero Background Image
            </label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0];

                if (!file) return;

                if (file.size > 5 * 1024 * 1024) {
                  alert("Image size must be less than 5 MB");
                  e.target.value = "";
                  return;
                }

                if (imagePreview) {
                  URL.revokeObjectURL(imagePreview);
                }

                setImageFile(file);
                setImagePreview(URL.createObjectURL(file));
              }}
              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#68736B] file:mr-3 file:rounded-md file:border-0 file:bg-[#0B6E3D] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
            />

            {imagePreview && (
              <img
                src={imagePreview}
                alt="Hero preview"
                className="mt-3 h-40 w-full rounded-lg border border-[#E4E1D8] object-cover"
              />
            )}

            {!imagePreview && form.backgroundImage && (
              <img
                src={form.backgroundImage}
                alt="Current hero background"
                className="mt-3 h-40 w-full rounded-lg border border-[#E4E1D8] object-cover"
              />
            )}

            <button
              type="button"
              onClick={uploadHeroImage}
              disabled={!imageFile || uploading}
              className="mt-3 rounded-lg bg-[#0B6E3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084C2B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Image"}
            </button>

            {form.backgroundImage && (
              <p className="mt-2 text-sm text-[#0B6E3D]">
                Image uploaded successfully.
              </p>
            )}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={saveHeroContent}
              disabled={saving || uploading}
              className="rounded-lg bg-[#0B6E3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084C2B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
