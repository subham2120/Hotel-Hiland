
import { createClient } from "@/lib/supabase/client";
import type {
  Room,
  CreateRoomInput,
  UpdateRoomInput,
} from "@/types/room";

const supabase = createClient();

// Get all rooms (Admin)
export async function getAllRooms(): Promise<Room[]> {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .order("room_number", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Room[];
}

// Get only active rooms (Public website)
export async function getActiveRooms(): Promise<Room[]> {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("is_active", true)
    .order("room_number", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Room[];
}

// Get single room by ID
export async function getRoomById(id: string): Promise<Room | null> {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as Room | null;
}

// Add new room (Admin)
export async function createRoom(
  room: CreateRoomInput
): Promise<Room> {
  const { data, error } = await supabase
    .from("rooms")
    .insert(room)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Room;
}

// Update existing room (Admin)
export async function updateRoom(
  id: string,
  updates: UpdateRoomInput
): Promise<Room> {
  const { data, error } = await supabase
    .from("rooms")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as Room;
}

// Delete room (Admin)
export async function deleteRoom(id: string): Promise<void> {
  const { error } = await supabase
    .from("rooms")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}
