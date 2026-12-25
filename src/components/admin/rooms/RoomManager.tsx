"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  BedDouble,
  CheckCircle2,
  Loader2,
  Plus,
  Power,
  RefreshCw,
  Snowflake,
  Users,
  Wind,
  X,
} from "lucide-react";

import RoomForm from "./RoomForm";
import { getAllRooms, updateRoom } from "@/services/room.service";
import type { Room } from "@/types/room";

export default function RoomManager() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllRooms();
      setRooms(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load rooms.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRooms();
  }, [loadRooms]);

  async function handleStatusChange(room: Room) {
    try {
      setUpdatingId(String(room.id));
      setError("");

      await updateRoom(room.id, {
        is_active: !room.is_active,
      });

      await loadRooms();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update room.");
    } finally {
      setUpdatingId(null);
    }
  }

  const acRooms = rooms.filter((room) => room.category === "AC").length;
  const nonAcRooms = rooms.filter((room) => room.category === "NON_AC").length;
  const activeRooms = rooms.filter((room) => room.is_active).length;

  return (
    <div className="space-y-6">
      {/* Add Room Form (Already styled as a card) */}
      {showForm && (
        <RoomForm
          onSuccess={() => {
            setShowForm(false);
            void loadRooms();
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#68736B]">
              Total Rooms
            </p>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F5EF] text-[#084C2B]">
              <BedDouble size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {rooms.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#68736B]">
              AC Rooms
            </p>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F5EF] text-[#0B6E3D]">
              <Snowflake size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {acRooms}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#68736B]">
              Non-AC Rooms
            </p>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F5EF] text-[#B8955A]">
              <Wind size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {nonAcRooms}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E4E1D8] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-[#68736B]">
              Active Rooms
            </p>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <p className="mt-3 font-heading text-3xl font-semibold text-[#084C2B]">
            {activeRooms}
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 sm:text-sm"
        >
          <AlertCircle size={16} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Room List Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E4E1D8] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E1D8] px-5 py-4">
          <h2 className="font-heading text-lg font-semibold text-[#084C2B]">
            All Rooms
          </h2>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadRooms()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E1D8] bg-[#F7F5EF] px-4 py-1.5 font-sans text-xs font-semibold text-[#084C2B] transition-colors hover:border-[#B8955A] disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-semibold shadow-sm transition-all duration-300 ${
                showForm
                  ? "border border-[#E4E1D8] bg-white text-[#202923] hover:border-[#084C2B]"
                  : "bg-[#084C2B] text-white hover:bg-[#B8955A]"
              }`}
            >
              {showForm ? <X size={14} /> : <Plus size={14} />}
              <span>{showForm ? "Close Form" : "Add Room"}</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center gap-2 p-12 text-center text-sm text-[#68736B]">
            <Loader2 size={22} className="animate-spin text-[#B8955A]" />
            <span>Loading rooms...</span>
          </div>
        ) : rooms.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F5EF] text-[#B8955A]">
              <BedDouble size={22} />
            </div>
            <p className="font-heading text-lg font-semibold text-[#084C2B]">
              No rooms added yet
            </p>
            <p className="mt-1 font-sans text-sm text-[#68736B]">
              Click &ldquo;Add Room&rdquo; above to create your first room.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left font-sans text-sm">
              <thead className="border-b border-[#E4E1D8] bg-[#F7F5EF] text-[11px] font-bold uppercase tracking-wider text-[#68736B]">
                <tr>
                  <th className="px-5 py-3.5">Room No.</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Price / Night</th>
                  <th className="px-5 py-3.5">Capacity</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4E1D8]">
                {rooms.map((room) => {
                  const isUpdating = updatingId === String(room.id);

                  return (
                    <tr
                      key={room.id}
                      className="transition-colors hover:bg-[#F7F5EF]/60"
                    >
                      <td className="px-5 py-4 font-semibold text-[#084C2B]">
                        #{room.room_number}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            room.category === "AC"
                              ? "bg-[#084C2B]/10 text-[#084C2B]"
                              : "bg-[#B8955A]/15 text-[#8A6D3B]"
                          }`}
                        >
                          {room.category === "AC" ? (
                            <Snowflake size={13} />
                          ) : (
                            <Wind size={13} />
                          )}
                          {room.category === "AC" ? "AC" : "Non-AC"}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-semibold text-[#202923]">
                        ₹{Number(room.price_per_night).toLocaleString("en-IN")}
                      </td>

                      <td className="px-5 py-4 text-[#68736B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Users size={14} className="text-[#B8955A]" />
                          {room.capacity} Guests
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                            room.is_active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              room.is_active ? "bg-emerald-600" : "bg-gray-400"
                            }`}
                          />
                          {room.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          disabled={isUpdating}
                          onClick={() => void handleStatusChange(room)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E1D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#084C2B] transition-colors hover:border-[#B8955A] hover:bg-[#F7F5EF] disabled:opacity-50"
                        >
                          {isUpdating ? (
                            <Loader2 size={13} className="animate-spin" />
                          ) : (
                            <Power size={13} />
                          )}
                          <span>
                            {room.is_active ? "Deactivate" : "Activate"}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
