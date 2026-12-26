"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  AlertCircle,
  BedDouble,
  CheckCircle2,
  Hash,
  IndianRupee,
  Loader2,
  Upload,
  Users,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { createRoom } from "@/services/room.service";

import type {
  RoomCategory,
  RoomType,
  RoomView,
  BedType,
} from "@/types/room";

interface RoomFormProps {
  onSuccess?: () => void;
  onCancel?: () => void;
}

interface SelectedImage {
  file: File;
  preview: string;
}

const MAX_IMAGES = 10;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const AMENITIES = [
  "Wi-Fi",
  "TV",
  "Geyser",
  "Wardrobe",
  "Air Conditioning",
  "Room Service",
  "Telephone",
  "Attached Bathroom",
];

export default function RoomForm({
  onSuccess,
  onCancel,
}: RoomFormProps) {
  const [roomNumber, setRoomNumber] = useState("");
  const [category, setCategory] = useState<RoomCategory>("AC");
  const [roomType, setRoomType] = useState<RoomType>("STANDARD");
  const [roomView, setRoomView] = useState<RoomView>("OTHER");
  const [hasBalcony, setHasBalcony] = useState(false);

  const [price, setPrice] = useState("");
  const [capacity, setCapacity] = useState("2");
  const [bedType, setBedType] = useState<BedType>("DOUBLE");
  const [description, setDescription] = useState("");
  const [amenities, setAmenities] = useState<string[]>([]);

  const [images, setImages] = useState<SelectedImage[]>([]);
  const imagesRef = useRef<SelectedImage[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });
    };
  }, []);

  function updateImages(nextImages: SelectedImage[]) {
    imagesRef.current = nextImages;
    setImages(nextImages);
  }

  function toggleAmenity(amenity: string) {
    setAmenities((current) =>
      current.includes(amenity)
        ? current.filter((item) => item !== amenity)
        : [...current, amenity]
    );
  }

  function handleImageChange(
    event: ChangeEvent<HTMLInputElement>
  ) {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = "";

    setError("");

    const remainingSlots = MAX_IMAGES - images.length;

    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_IMAGES} images allowed.`);
      return;
    }

    const validImages: SelectedImage[] = [];

    for (const file of selectedFiles) {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(
          file.type
        )
      ) {
        setError("Only JPG, PNG and WEBP images are allowed.");
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`${file.name} exceeds the 5 MB limit.`);
        continue;
      }

      if (validImages.length >= remainingSlots) {
        setError(`You can upload maximum ${MAX_IMAGES} images.`);
        break;
      }

      validImages.push({
        file,
        preview: URL.createObjectURL(file),
      });
    }

    updateImages([...images, ...validImages]);
  }

  function removeImage(index: number) {
    const imageToRemove = images[index];

    if (!imageToRemove) return;

    URL.revokeObjectURL(imageToRemove.preview);

    updateImages(images.filter((_, i) => i !== index));
  }

  async function uploadRoomImages(): Promise<{
    urls: string[];
    paths: string[];
  }> {
    const supabase = createClient();
    const uploadedPaths: string[] = [];

    try {
      for (const image of images) {
        const extension =
          image.file.name.split(".").pop()?.toLowerCase() || "jpg";

        const filePath = `rooms/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("hotel-hiland")
          .upload(filePath, image.file, {
            cacheControl: "3600",
            upsert: false,
            contentType: image.file.type,
          });

        if (uploadError) throw uploadError;

        uploadedPaths.push(filePath);
      }

      const urls = uploadedPaths.map((path) => {
        const { data } = supabase.storage
          .from("hotel-hiland")
          .getPublicUrl(path);

        return data.publicUrl;
      });

      return {
        urls,
        paths: uploadedPaths,
      };
    } catch (uploadError) {
      if (uploadedPaths.length > 0) {
        await supabase.storage
          .from("hotel-hiland")
          .remove(uploadedPaths);
      }

      throw uploadError;
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!roomNumber.trim()) {
      setError("Please enter room number.");
      return;
    }

    if (
      !price.trim() ||
      !Number.isFinite(Number(price)) ||
      Number(price) < 0
    ) {
      setError("Please enter a valid room price.");
      return;
    }

    if (
      !Number.isInteger(Number(capacity)) ||
      Number(capacity) < 1
    ) {
      setError("Capacity must be at least 1.");
      return;
    }

    let uploadedPaths: string[] = [];

    try {
      setLoading(true);

      const uploadResult = await uploadRoomImages();
      uploadedPaths = uploadResult.paths;

      await createRoom({
        room_number: roomNumber.trim(),
        category,
        room_type: roomType,
        price_per_night: Number(price),
        capacity: Number(capacity),
        bed_type: bedType,
        has_balcony: hasBalcony,
        room_view: roomView,
        amenities,
        description: description.trim(),
        images: uploadResult.urls,
        is_active: true,
      });

      setSuccess("Room added successfully!");

      images.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });

      updateImages([]);

      setRoomNumber("");
      setCategory("AC");
      setRoomType("STANDARD");
      setRoomView("OTHER");
      setHasBalcony(false);
      setPrice("");
      setCapacity("2");
      setBedType("DOUBLE");
      setDescription("");
      setAmenities([]);

      onSuccess?.();
    } catch (err) {
      if (uploadedPaths.length > 0) {
        const supabase = createClient();

        await supabase.storage
          .from("hotel-hiland")
          .remove(uploadedPaths);
      }

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while adding room."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] p-6 shadow-sm sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[#B8955A]" />

      {/* Header */}
      <div className="mb-6 border-b border-[#E4E1D8] pb-4">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="h-[1px] w-5 bg-[#B8955A]" />

          <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#B8955A]">
            Hotel Hiland Admin
          </p>
        </div>

        <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
          Add New Room
        </h2>

        <p className="mt-1 font-sans text-xs text-[#68736B] sm:text-sm">
          Enter room details and select room photographs.
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 sm:text-sm"
        >
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 sm:text-sm"
        >
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {/* Room Information */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        {/* Room Number */}
        <div>
          <label
            htmlFor="roomNumber"
            className="mb-1.5 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            <Hash size={13} className="text-[#B8955A]" />
            Room Number *
          </label>

          <input
            id="roomNumber"
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            placeholder="Example: 101"
            required
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none transition-colors focus:border-[#B8955A]"
          />
        </div>

        {/* AC Category */}
        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            AC Category *
          </label>

          <select
            id="category"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as RoomCategory)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          >
            <option value="AC">AC Room</option>
            <option value="NON_AC">Non-AC Room</option>
          </select>
        </div>

        {/* Room Type */}
        <div>
          <label
            htmlFor="roomType"
            className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            Room Type *
          </label>

          <select
            id="roomType"
            value={roomType}
            onChange={(e) =>
              setRoomType(e.target.value as RoomType)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          >
            <option value="STANDARD">Standard</option>
            <option value="DELUXE">Deluxe</option>
            <option value="SUPER_DELUXE">Super Deluxe</option>
            <option value="SUITE">Suite</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label
            htmlFor="price"
            className="mb-1.5 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            <IndianRupee size={13} className="text-[#B8955A]" />
            Price Per Night (₹) *
          </label>

          <input
            id="price"
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price"
            required
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          />
        </div>

        {/* Guest Capacity */}
        <div>
          <label
            htmlFor="capacity"
            className="mb-1.5 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            <Users size={13} className="text-[#B8955A]" />
            Guest Capacity *
          </label>

          <input
            id="capacity"
            type="number"
            min="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          />
        </div>

        {/* Bed Type */}
        <div>
          <label
            htmlFor="bedType"
            className="mb-1.5 flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            <BedDouble size={13} className="text-[#B8955A]" />
            Bed Type *
          </label>

          <select
            id="bedType"
            value={bedType}
            onChange={(e) =>
              setBedType(e.target.value as BedType)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          >
            <option value="SINGLE">Single Bed</option>
            <option value="DOUBLE">Double Bed</option>
            <option value="QUEEN">Queen Bed</option>
            <option value="KING">King Bed</option>
          </select>
        </div>

        {/* Room View */}
        <div>
          <label
            htmlFor="roomView"
            className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            Room View
          </label>

          <select
            id="roomView"
            value={roomView}
            onChange={(e) =>
              setRoomView(e.target.value as RoomView)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          >
            <option value="GARDEN">Garden View</option>
            <option value="CITY">City View</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        {/* Balcony */}
        <div className="flex items-center gap-3 rounded-xl border border-[#E4E1D8] bg-white px-4 py-3">
          <input
            id="hasBalcony"
            type="checkbox"
            checked={hasBalcony}
            onChange={(e) =>
              setHasBalcony(e.target.checked)
            }
            className="h-4 w-4 accent-[#0B6E3D]"
          />

          <label
            htmlFor="hasBalcony"
            className="text-sm font-semibold text-[#084C2B]"
          >
            Balcony Available
          </label>
        </div>

        {/* Amenities */}
        <div className="sm:col-span-2">
          <label className="mb-3 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room Amenities
          </label>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {AMENITIES.map((amenity) => (
              <label
                key={amenity}
                className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#E4E1D8] bg-white px-3 py-2.5 text-sm text-[#202923]"
              >
                <input
                  type="checkbox"
                  checked={amenities.includes(amenity)}
                  onChange={() => toggleAmenity(amenity)}
                  className="h-4 w-4 accent-[#0B6E3D]"
                />

                {amenity}
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label
            htmlFor="description"
            className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
          >
            Room Description
          </label>

          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter room highlights and details..."
            className="w-full resize-none rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 font-sans text-sm text-[#202923] outline-none focus:border-[#B8955A]"
          />
        </div>
      </div>

      {/* Room Photos */}
      <div className="mt-6 space-y-3 border-t border-[#E4E1D8] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <label
              htmlFor="roomImages"
              className="block font-sans text-xs font-semibold uppercase tracking-wide text-[#084C2B]"
            >
              Room Photos
            </label>

            <p className="mt-0.5 font-sans text-xs text-[#68736B]">
              Select up to {MAX_IMAGES} JPG, PNG or WEBP images
              (max 5 MB each).
            </p>
          </div>

          <span className="rounded-full border border-[#E4E1D8] bg-white px-3 py-1 font-sans text-[11px] font-semibold text-[#084C2B]">
            {images.length} / {MAX_IMAGES} selected
          </span>
        </div>

        <input
          id="roomImages"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleImageChange}
          disabled={loading || images.length >= MAX_IMAGES}
          className="w-full rounded-xl border border-[#E4E1D8] bg-white px-3.5 py-2.5 text-sm text-[#68736B] file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-[#0B6E3D] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-[#084C2B] disabled:cursor-not-allowed disabled:opacity-60"
        />

        {images.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {images.map((image, index) => (
              <div
                key={image.preview}
                className="group relative overflow-hidden rounded-xl border border-[#E4E1D8] bg-white shadow-sm"
              >
                <img
                  src={image.preview}
                  alt={`Room preview ${index + 1}`}
                  className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  disabled={loading}
                  aria-label={`Remove image ${index + 1}`}
                  className="absolute right-2 top-2 rounded-full bg-white/95 p-1.5 text-red-600 shadow-sm transition-colors hover:bg-red-50 disabled:opacity-50"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#E4E1D8] pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-full border border-[#E4E1D8] bg-white px-6 py-2.5 font-sans text-xs font-semibold text-[#202923] transition-colors hover:border-[#084C2B] hover:text-[#084C2B] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084C2B] px-7 py-2.5 font-sans text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B8955A] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 sm:text-sm"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Upload size={15} />
          )}

          <span>
            {loading ? "Uploading & Saving..." : "Save Room"}
          </span>
        </button>
      </div>
    </form>
  );
}
