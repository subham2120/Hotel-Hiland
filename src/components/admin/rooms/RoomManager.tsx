"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import {
  AlertCircle,
  AlertTriangle,
  BedDouble,
  CheckCircle2,
  Loader2,
  Pencil,
  Plus,
  Power,
  RefreshCw,
  Search,
  Snowflake,
  Trash2,
  Users,
  Wind,
  X,
} from "lucide-react";

import RoomForm from "./RoomForm";
import RoomEditForm from "./RoomEditForm";

import {
  getAllRooms,
  updateRoom,
  deleteRoom,
} from "@/services/room.service";

import type { Room } from "@/types/room";

export default function RoomManager() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);
  const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "AC" | "NON_AC">("ALL");

  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllRooms();
      setRooms(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load rooms."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRooms();
  }, [loadRooms]);

  async function handleStatusChange(room: Room) {
    try {
      setUpdatingId(room.id);
      setError("");
      setSuccess("");

      await updateRoom(room.id, {
        is_active: !room.is_active,
      });

      setSuccess(
        room.is_active
          ? `Room #${room.room_number} deactivated successfully.`
          : `Room #${room.room_number} activated successfully.`
      );

      await loadRooms();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update room."
      );
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDeleteRoom() {
    if (!roomToDelete) return;

    const selectedRoom = roomToDelete;

    try {
      setDeletingId(selectedRoom.id);
      setError("");
      setSuccess("");

      await deleteRoom(selectedRoom.id);

      setSuccess(
        `Room #${selectedRoom.room_number} deleted successfully.`
      );

      setRoomToDelete(null);

      await loadRooms();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete room. Check whether it has related booking records."
      );
    } finally {
      setDeletingId(null);
    }
  }

  function handleAddSuccess() {
    setShowForm(false);
    setSuccess("Room added successfully.");
    void loadRooms();
  }

  function handleEditSuccess() {
    setEditingRoom(null);
    setSuccess("Room updated successfully.");
    void loadRooms();
  }

  const acRooms = rooms.filter((room) => room.category === "AC").length;
  const nonAcRooms = rooms.filter((room) => room.category === "NON_AC").length;
  const activeRooms = rooms.filter((room) => room.is_active).length;
  const inactiveRooms = rooms.length - activeRooms;

  const filteredRooms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return rooms.filter((room) => {
      const matchesCategory =
        categoryFilter === "ALL" || room.category === categoryFilter;

      const matchesSearch =
        !q ||
        room.room_number.toLowerCase().includes(q) ||
        (room.room_type?.toLowerCase().replaceAll("_", " ") ?? "").includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [rooms, searchQuery, categoryFilter]);

  return (
    <div className="space-y-6">
      {/* Add Room Form */}
      {showForm && !editingRoom && (
        <RoomForm
          onSuccess={handleAddSuccess}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Edit Room Form */}
      {editingRoom && (
        <RoomEditForm
          room={editingRoom}
          onSuccess={handleEditSuccess}
          onCancel={() => setEditingRoom(null)}
        />
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8955A]/50 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-[#084C2B]/80" />
          <div className="flex items-center justify-between">
            <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
              Total Rooms
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F5EF] text-[#084C2B] transition-colors group-hover:bg-[#084C2B] group-hover:text-white">
              <BedDouble size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {rooms.length}
          </p>
          <p className="mt-1 font-sans text-xs text-[#68736B]">
            Complete inventory
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8955A]/50 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-[#0B6E3D]" />
          <div className="flex items-center justify-between">
            <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
              AC Rooms
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#084C2B]/5 text-[#0B6E3D] transition-colors group-hover:bg-[#0B6E3D] group-hover:text-white">
              <Snowflake size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {acRooms}
          </p>
          <p className="mt-1 font-sans text-xs text-[#68736B]">
            Air conditioned
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8955A]/50 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-[#B8955A]" />
          <div className="flex items-center justify-between">
            <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
              Non-AC Rooms
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B8955A]/10 text-[#B8955A] transition-colors group-hover:bg-[#B8955A] group-hover:text-white">
              <Wind size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {nonAcRooms}
          </p>
          <p className="mt-1 font-sans text-xs text-[#68736B]">
            Standard comfort
          </p>
        </div>

        <div className="group relative overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8955A]/50 hover:shadow-md">
          <div className="absolute inset-x-0 top-0 h-0.5 bg-emerald-600" />
          <div className="flex items-center justify-between">
            <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
              Active Rooms
            </p>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {activeRooms}
          </p>
          <p className="mt-1 font-sans text-xs text-[#68736B]">
            {inactiveRooms} inactive
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 shadow-sm sm:text-sm"
        >
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => setError("")}
            className="ml-auto text-red-500 transition-colors hover:text-red-700"
            aria-label="Dismiss error"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Success Alert */}
      {success && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800 shadow-sm sm:text-sm"
        >
          <CheckCircle2 size={16} className="shrink-0" />
          <span>{success}</span>
          <button
            type="button"
            onClick={() => setSuccess("")}
            className="ml-auto text-emerald-600 transition-colors hover:text-emerald-800"
            aria-label="Dismiss success message"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* Room List */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
        {/* Header & Actions */}
        <div className="flex flex-col gap-4 border-b border-[#E4E1D8] bg-[#F7F5EF]/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#084C2B]">
              All Rooms
            </h2>
            <p className="mt-0.5 font-sans text-xs text-[#68736B]">
              Manage your hotel room inventory, pricing, and availability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadRooms()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E1D8] bg-white px-4 py-2 font-sans text-xs font-semibold text-[#084C2B] transition-colors hover:border-[#B8955A] hover:bg-[#F7F5EF] disabled:opacity-50"
            >
              <RefreshCw
                size={14}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingRoom(null);
                setShowForm((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-sans text-xs font-semibold shadow-sm transition-all ${
                showForm
                  ? "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#084C2B]"
                  : "bg-[#084C2B] text-white hover:bg-[#B8955A]"
              }`}
            >
              {showForm ? <X size={14} /> : <Plus size={14} />}
              {showForm ? "Close Form" : "Add Room"}
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        {!loading && rooms.length > 0 && (
          <div className="flex flex-col gap-3 border-b border-[#E4E1D8] px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68736B]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search room no. or type..."
                className="w-full rounded-full border border-[#E4E1D8] bg-[#F7F5EF]/60 py-2 pl-9 pr-4 font-sans text-xs text-[#202923] outline-none transition-colors focus:border-[#B8955A] focus:bg-white sm:text-sm"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {(["ALL", "AC", "NON_AC"] as const).map((cat) => {
                const active = categoryFilter === cat;
                const label =
                  cat === "ALL" ? "All" : cat === "AC" ? "AC" : "Non-AC";
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#084C2B] text-white shadow-sm"
                        : "border border-[#E4E1D8] bg-white text-[#68736B] hover:border-[#B8955A] hover:text-[#084C2B]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center gap-2.5 p-14 text-center text-sm text-[#68736B]">
            <Loader2 size={24} className="animate-spin text-[#B8955A]" />
            <span>Loading rooms...</span>
          </div>
        ) : rooms.length === 0 ? (
          <div className="p-14 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F5EF] text-[#B8955A]">
              <BedDouble size={26} />
            </div>
            <p className="font-heading text-xl font-semibold text-[#084C2B]">
              No rooms added yet
            </p>
            <p className="mt-1 font-sans text-sm text-[#68736B]">
              Click <span className="font-semibold text-[#084C2B]">Add Room</span> above to create your first room.
            </p>
          </div>
        ) : filteredRooms.length === 0 ? (
          <div className="p-12 text-center">
            <p className="font-heading text-lg font-semibold text-[#084C2B]">
              No matching rooms found
            </p>
            <p className="mt-1 font-sans text-xs text-[#68736B] sm:text-sm">
              Try clearing your search or switching the category filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left font-sans text-sm">
              <thead className="border-b border-[#E4E1D8] bg-[#F7F5EF] text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
                <tr>
                  <th className="px-5 py-3.5">Room</th>
                  <th className="px-5 py-3.5">Room Type</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price / Night</th>
                  <th className="px-5 py-3.5">Capacity</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4E1D8]/80">
                {filteredRooms.map((room) => {
                  const isUpdating = updatingId === room.id;
                  const isDeleting = deletingId === room.id;
                  const coverImage = room.images?.[0];

                  return (
                    <tr
                      key={room.id}
                      className="transition-colors hover:bg-[#F7F5EF]/60"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E1D8] bg-[#F7F5EF] text-[#B8955A]">
                            {coverImage ? (
                              <img
                                src={coverImage}
                                alt={`Room ${room.room_number}`}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <BedDouble size={18} />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-[#084C2B]">
                              #{room.room_number}
                            </p>
                            {room.bed_type && (
                              <p className="text-[11px] capitalize text-[#68736B]">
                                {room.bed_type.toLowerCase()} bed
                              </p>
                            )}
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-3.5 font-medium text-[#202923]">
                        {room.room_type?.replaceAll("_", " ") || "Standard"}
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            room.category === "AC"
                              ? "bg-[#084C2B]/10 text-[#084C2B]"
                              : "bg-[#B8955A]/15 text-[#8A6D3B]"
                          }`}
                        >
                          {room.category === "AC" ? (
                            <Snowflake size={12} />
                          ) : (
                            <Wind size={12} />
                          )}
                          {room.category === "AC" ? "AC" : "Non-AC"}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 font-semibold text-[#084C2B]">
                        ₹{Number(room.price_per_night).toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-3.5 text-[#68736B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users size={14} className="text-[#B8955A]" />
                          {room.capacity} Guests
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            room.is_active
                              ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70"
                              : "bg-gray-100 text-gray-600 ring-1 ring-gray-200"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              room.is_active
                                ? "bg-emerald-600"
                                : "bg-gray-400"
                            }`}
                          />
                          {room.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-2">
                          {/* Edit */}
                          <button
                            type="button"
                            title="Edit room"
                            aria-label={`Edit room ${room.room_number}`}
                            disabled={isUpdating || isDeleting}
                            onClick={() => {
                              setShowForm(false);
                              setEditingRoom(room);
                              setError("");
                              setSuccess("");
                            }}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E1D8] bg-white text-[#084C2B] transition-colors hover:border-[#B8955A] hover:bg-[#F7F5EF] disabled:opacity-50"
                          >
                            <Pencil size={15} />
                          </button>

                          {/* Activate / Deactivate */}
                          <button
                            type="button"
                            title={room.is_active ? "Deactivate room" : "Activate room"}
                            aria-label={
                              room.is_active
                                ? `Deactivate room ${room.room_number}`
                                : `Activate room ${room.room_number}`
                            }
                            disabled={isUpdating || isDeleting}
                            onClick={() => void handleStatusChange(room)}
                            className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors disabled:opacity-50 ${
                              room.is_active
                                ? "border-[#E4E1D8] text-[#B8955A] hover:border-[#B8955A] hover:bg-[#B8955A]/10"
                                : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            }`}
                          >
                            {isUpdating ? (
                              <Loader2 size={15} className="animate-spin" />
                            ) : (
                              <Power size={15} />
                            )}
                          </button>

                          {/* Delete */}
                          <button
                            type="button"
                            title="Delete room"
                            aria-label={`Delete room ${room.room_number}`}
                            disabled={isUpdating || isDeleting}
                            onClick={() => setRoomToDelete(room)}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-white text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                          >
                            {isDeleting ? (
                              <Loader2 size={15} className="animate-spin" />
                            ) : (
                              <Trash2 size={15} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {roomToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              deletingId === null
            ) {
              setRoomToDelete(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-room-title"
            className="w-full max-w-md overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-2xl"
          >
            <div className="h-1 w-full bg-red-600" />
            <div className="p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <AlertTriangle size={24} />
              </div>

              <h3
                id="delete-room-title"
                className="font-heading text-xl font-semibold text-[#084C2B]"
              >
                Delete Room?
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#68736B]">
                Are you sure you want to delete room{" "}
                <strong className="text-[#084C2B]">
                  #{roomToDelete.room_number}
                </strong>
                ? This action cannot be undone.
              </p>

              <p className="mt-3 rounded-xl border border-red-100 bg-red-50/70 px-3.5 py-2.5 text-xs text-red-700">
                If booking records reference this room, the database may
                prevent deletion. You can deactivate the room instead.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={deletingId !== null}
                  onClick={() => setRoomToDelete(null)}
                  className="rounded-full border border-[#E4E1D8] px-5 py-2.5 text-xs font-semibold text-[#202923] transition-colors hover:bg-[#F7F5EF] disabled:opacity-50 sm:text-sm"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  disabled={deletingId !== null}
                  onClick={() => void handleDeleteRoom()}
                  className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-red-700 disabled:opacity-50 sm:text-sm"
                >
                  {deletingId ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Trash2 size={15} />
                  )}
                  Delete Room
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
