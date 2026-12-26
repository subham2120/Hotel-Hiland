
export type BookingStatus =
  | "PENDING"
  | "CONFIRMED"
  | "CANCELLED";

export interface Booking {
  id: string;

  customer_name: string;
  customer_phone: string;
  customer_email: string | null;

  check_in: string;
  check_out: string;

  adults: number;
  children: number;

  room_id: string | null;

  special_request: string | null;

  status: BookingStatus;

  admin_notes: string | null;

  created_at: string;
  updated_at: string;
}
