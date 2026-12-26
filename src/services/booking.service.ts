
import { createClient } from "@/lib/supabase/client";
import type { Room } from "@/types/room";

const supabase = createClient();

export interface RoomAvailabilityInput {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
}

export interface SubmitBookingInput {
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomId: string | null;
  specialRequest: string;
}

export async function getAvailableRooms({
  checkIn,
  checkOut,
  adults,
  children,
}: RoomAvailabilityInput): Promise<Room[]> {
  const { data, error } = await supabase.rpc(
    "get_available_rooms",
    {
      p_check_in: checkIn,
      p_check_out: checkOut,
      p_adults: adults,
      p_children: children,
    }
  );

  if (error) throw new Error(error.message);

  return (data ?? []) as Room[];
}

export async function submitBookingRequest(
  input: SubmitBookingInput
): Promise<string> {
  const { data, error } = await supabase.rpc(
    "submit_booking_request",
    {
      p_customer_name: input.customerName,
      p_customer_phone: input.customerPhone,
      p_customer_email: input.customerEmail || null,
      p_check_in: input.checkIn,
      p_check_out: input.checkOut,
      p_adults: input.adults,
      p_children: input.children,
      p_room_id: input.roomId,
      p_special_request: input.specialRequest || null,
    }
  );

  if (error) throw new Error(error.message);

  if (!data) {
    throw new Error("Booking request could not be created.");
  }

  return data as string;
}
