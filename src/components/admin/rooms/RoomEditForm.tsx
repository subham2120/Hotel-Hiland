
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
  CheckCircle2,
  Loader2,
  Save,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { updateRoom } from "@/services/room.service";

import type {
  Room,
  RoomCategory,
  RoomType,
  RoomView,
  BedType,
} from "@/types/room";

interface RoomEditFormProps {
  room: Room;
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

export default function RoomEditForm({
  room,
  onSuccess,
  onCancel,
}: RoomEditFormProps) {
  const [roomNumber, setRoomNumber] = useState(room.room_number);
  const [category, setCategory] = useState<RoomCategory>(room.category);
  const [roomType, setRoomType] = useState<RoomType>(room.room_type);
  const [roomView, setRoomView] = useState<RoomView>(
    room.room_view ?? "OTHER"
  );

  const [hasBalcony, setHasBalcony] = useState(
    room.has_balcony ?? false
  );

  const [price, setPrice] = useState(
    String(room.price_per_night)
  );

  const [capacity, setCapacity] = useState(
    String(room.capacity)
  );

  const [bedType, setBedType] = useState<BedType>(
    room.bed_type as BedType
  );

  const [description, setDescription] = useState(
    room.description ?? ""
  );

  const [amenities, setAmenities] = useState<string[]>(
    room.amenities ?? []
  );

  const [existingImages, setExistingImages] = useState<string[]>(
    room.images ?? []
  );

  const [newImages, setNewImages] = useState<SelectedImage[]>([]);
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

  function updateNewImages(nextImages: SelectedImage[]) {
    imagesRef.current = nextImages;
    setNewImages(nextImages);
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
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";

    setError("");

    const remainingSlots =
      MAX_IMAGES - existingImages.length - newImages.length;

    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_IMAGES} images allowed.`);
      return;
    }

    const validImages: SelectedImage[] = [];

    for (const file of files) {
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
        setError(`Maximum ${MAX_IMAGES} images allowed.`);
        break;
      }

      validImages.push({
        file,
        preview: URL.createObjectURL(file),
      });
    }

    updateNewImages([...newImages, ...validImages]);
  }

  function removeExistingImage(index: number) {
    setExistingImages((current) =>
      current.filter((_, i) => i !== index)
    );
  }

  function removeNewImage(index: number) {
    const image = newImages[index];

    if (!image) return;

    URL.revokeObjectURL(image.preview);

    updateNewImages(
      newImages.filter((_, i) => i !== index)
    );
  }

  async function uploadNewImages(): Promise<{
    urls: string[];
    paths: string[];
  }> {
    const supabase = createClient();
    const uploadedPaths: string[] = [];

    try {
      for (const image of newImages) {
        const extension =
          image.file.name.split(".").pop()?.toLowerCase() || "jpg";

        const path = `rooms/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("hotel-hiland")
          .upload(path, image.file, {
            cacheControl: "3600",
            upsert: false,
            contentType: image.file.type,
          });

        if (uploadError) throw uploadError;

        uploadedPaths.push(path);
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
    } catch (err) {
      if (uploadedPaths.length > 0) {
        await supabase.storage
          .from("hotel-hiland")
          .remove(uploadedPaths);
      }

      throw err;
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

    if (existingImages.length + newImages.length > MAX_IMAGES) {
      setError(`Maximum ${MAX_IMAGES} images allowed.`);
      return;
    }

    let uploadedPaths: string[] = [];

    try {
      setLoading(true);

      const uploadResult = await uploadNewImages();
      uploadedPaths = uploadResult.paths;

      await updateRoom(room.id, {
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
        images: [...existingImages, ...uploadResult.urls],
      });

      setSuccess("Room updated successfully!");

      newImages.forEach((image) => {
        URL.revokeObjectURL(image.preview);
      });

      updateNewImages([]);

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
          : "Something went wrong while updating room."
      );
    } finally {
      setLoading(false);
    }
  }

  const totalImages = existingImages.length + newImages.length;

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-[#F7F5EF] p-6 shadow-sm sm:p-8"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-[#B8955A]" />

      {/* Header */}
      <div className="mb-6 flex items-start justify-between gap-3 border-b border-[#E4E1D8] pb-4">
        <div>
          <p className="mb-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#B8955A]">
            Hotel Hiland Admin
          </p>

          <h2 className="font-heading text-2xl font-semibold text-[#084C2B]">
            Edit Room #{room.room_number}
          </h2>

          <p className="mt-1 text-xs text-[#68736B] sm:text-sm">
            Update room details and photographs.
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close edit form"
            className="rounded-full border border-[#E4E1D8] bg-white p-2 text-[#68736B] hover:text-[#084C2B] disabled:opacity-50"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          <CheckCircle2 size={16} />
          {success}
        </div>
      )}

      {/* Main Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room Number *
          </label>

          <input
            value={roomNumber}
            onChange={(e) => setRoomNumber(e.target.value)}
            required
            placeholder="Example: 101"
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            AC Category *
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as RoomCategory)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          >
            <option value="AC">AC Room</option>
            <option value="NON_AC">Non-AC Room</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room Type *
          </label>

          <select
            value={roomType}
            onChange={(e) =>
              setRoomType(e.target.value as RoomType)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          >
            <option value="STANDARD">Standard</option>
            <option value="DELUXE">Deluxe</option>
            <option value="SUPER_DELUXE">Super Deluxe</option>
            <option value="SUITE">Suite</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Price Per Night (₹) *
          </label>

          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Guest Capacity *
          </label>

          <input
            type="number"
            min="1"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            required
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Bed Type *
          </label>

          <select
            value={bedType}
            onChange={(e) =>
              setBedType(e.target.value as BedType)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          >
            <option value="SINGLE">Single Bed</option>
            <option value="DOUBLE">Double Bed</option>
            <option value="QUEEN">Queen Bed</option>
            <option value="KING">King Bed</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room View
          </label>

          <select
            value={roomView}
            onChange={(e) =>
              setRoomView(e.target.value as RoomView)
            }
            className="w-full rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          >
            <option value="GARDEN">Garden View</option>
            <option value="CITY">City View</option>
            <option value="OTHER">Other</option>
          </select>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#E4E1D8] bg-white px-4 py-3">
          <input
            id="editBalcony"
            type="checkbox"
            checked={hasBalcony}
            onChange={(e) => setHasBalcony(e.target.checked)}
            className="h-4 w-4 accent-[#0B6E3D]"
          />

          <label
            htmlFor="editBalcony"
            className="text-sm font-semibold text-[#084C2B]"
          >
            Balcony Available
          </label>
        </div>

        {/* Amenities */}
        <div className="sm:col-span-2">
          <label className="mb-3 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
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
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room Description
          </label>

          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter room description..."
            className="w-full resize-none rounded-xl border border-[#E4E1D8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B8955A]"
          />
        </div>
      </div>

      {/* Images */}
      <div className="mt-6 border-t border-[#E4E1D8] pt-5">
        <div className="mb-3 flex items-center justify-between">
          <label className="text-xs font-semibold uppercase tracking-wide text-[#084C2B]">
            Room Photos
          </label>

          <span className="text-xs font-semibold text-[#68736B]">
            {totalImages} / {MAX_IMAGES}
          </span>
        </div>

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleImageChange}
          disabled={loading || totalImages >= MAX_IMAGES}
          className="w-full rounded-xl border border-[#E4E1D8] bg-white px-3 py-2.5 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[#0B6E3D] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
        />

        {/* Existing Photos */}
        {existingImages.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-[#68736B]">
              Existing Photos
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {existingImages.map((url, index) => (
                <div
                  key={`${url}-${index}`}
                  className="group relative overflow-hidden rounded-xl border border-[#E4E1D8] bg-white"
                >
                  <img
                    src={url}
                    alt={`Existing room photo ${index + 1}`}
                    className="h-28 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeExistingImage(index)}
                    disabled={loading}
                    aria-label={`Remove existing photo ${index + 1}`}
                    className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow-sm hover:bg-red-50 disabled:opacity-50"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Photos */}
        {newImages.length > 0 && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-semibold text-[#68736B]">
              New Photos
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {newImages.map((image, index) => (
                <div
                  key={image.preview}
                  className="group relative overflow-hidden rounded-xl border border-[#E4E1D8] bg-white"
                >
                  <img
                    src={image.preview}
                    alt={`New room photo ${index + 1}`}
                    className="h-28 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeNewImage(index)}
                    disabled={loading}
                    aria-label={`Remove new photo ${index + 1}`}
                    className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-600 shadow-sm hover:bg-red-50 disabled:opacity-50"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#E4E1D8] pt-5">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-full border border-[#E4E1D8] bg-white px-6 py-2.5 text-sm font-semibold text-[#202923] hover:border-[#084C2B] disabled:opacity-50"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084C2B] px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#B8955A] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Save size={15} />
          )}

          {loading ? "Updating Room..." : "Update Room"}
        </button>
      </div>
    </form>
  );
}
