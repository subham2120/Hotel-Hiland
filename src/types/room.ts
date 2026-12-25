
export type RoomCategory = "AC" | "NON_AC";

export interface Room {
  id: string;
  room_number: string;
  category: RoomCategory;
  price_per_night: number;
  capacity: number;
  bed_type: string;
  description: string;
  images: string[];
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateRoomInput {
  room_number: string;
  category: RoomCategory;
  price_per_night: number;
  capacity: number;
  bed_type: string;
  description: string;
  images: string[];
  is_active: boolean;
}

export type UpdateRoomInput = Partial<CreateRoomInput>;
