
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface AboutForm {
  title: string;
  description: string;
  secondDescription: string;
  highlight1: string;
  highlight2: string;
  highlight3: string;
  image: string;
}

export default function AboutEditor() {
  const [form, setForm] = useState<AboutForm>({
    title: "A Welcoming Stay, A Memorable Experience",
    description: "",
    secondDescription: "",
    highlight1: "24/7 Front Desk",
    highlight2: "Opp. Ruby Hospital",
    highlight3: "Clean & Cozy Rooms",
    image: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadAboutContent() {
      try {
        const supabase = createClient();

        const { data, error } = await supabase
          .from("home_page_content")
          .select("content")
          .eq("id", "home")
          .single();

        if (error) throw error;

        const about = data?.content?.about;

        if (about) {
          setForm((prev) => ({
            ...prev,
            ...about,
          }));
        }
      } catch (error) {
        console.error("About loading error:", error);
        alert("Unable to load About content.");
      } finally {
        setLoading(false);
      }
    }

    loadAboutContent();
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

  async function uploadAboutImage() {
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

      const filePath = `home/about-${Date.now()}.${fileExt}`;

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
        image: data.publicUrl,
      }));

      setImageFile(null);

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setImagePreview("");

      alert("About image uploaded successfully!");
    } catch (error) {
      console.error("About image upload error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Image upload failed."
      );
    } finally {
      setUploading(false);
    }
  }

  async function saveAboutContent() {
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
        about: form,
      };

      const { error } = await supabase
        .from("home_page_content")
        .update({
          content: updatedContent,
          updated_at: new Date().toISOString(),
          is_published: true,
        })
        .eq("id", "home");

      if (error) throw error;

      alert("About content saved successfully!");
    } catch (error) {
      console.error("About save error:", error);
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save About content."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-[#E4E1D8] bg-white p-6">
      <div>
        <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
          About Section
        </h2>
        <p className="mt-0.5 text-sm text-[#68736B]">
          Manage your homepage About content.
        </p>
      </div>

      {loading ? (
        <p className="py-8 text-center text-sm text-[#68736B]">
          Loading About content...
        </p>
      ) : (
        <>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              About Title
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
              placeholder="A Welcoming Stay, A Memorable Experience"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              First Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
              placeholder="Enter first description"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              Second Description
            </label>
            <textarea
              name="secondDescription"
              value={form.secondDescription}
              onChange={handleChange}
              rows={3}
              className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
              placeholder="Enter second description"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {(["highlight1", "highlight2", "highlight3"] as const).map(
              (field, index) => (
                <div key={field}>
                  <label className="mb-1.5 block text-sm font-medium text-[#202923]">
                    Highlight {index + 1}
                  </label>
                  <input
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] px-3.5 py-2.5 text-sm text-[#202923] outline-none focus:border-[#B8955A] focus:bg-white"
                    placeholder="Enter highlight"
                  />
                </div>
              )
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#202923]">
              About Image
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

            {(imagePreview || form.image) && (
              <img
                src={imagePreview || form.image}
                alt="About preview"
                className="mt-3 h-40 w-full rounded-lg border border-[#E4E1D8] object-cover"
              />
            )}

            <button
              type="button"
              onClick={uploadAboutImage}
              disabled={!imageFile || uploading}
              className="mt-3 rounded-lg bg-[#0B6E3D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084C2B] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? "Uploading..." : "Upload Image"}
            </button>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={saveAboutContent}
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
