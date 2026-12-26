export type RoomCategory = "AC" | "NON_AC";

export type RoomType =
  | "STANDARD"
  | "DELUXE"
  | "SUPER_DELUXE"
  | "SUITE";

export type RoomView =
  | "GARDEN"
  | "CITY"
  | "OTHER";

export type BedType =
  | "SINGLE"
  | "DOUBLE"
  | "QUEEN"
  | "KING";

export interface Room {
  id: string;
  room_number: string;

  category: RoomCategory;
  room_type: RoomType;

  price_per_night: number;
  capacity: number;
  bed_type: BedType;

  has_balcony: boolean;
  room_view: RoomView;
  amenities: string[];

  description: string;
  images: string[];

  is_active: boolean;

  created_at: string;
  updated_at: string;
}

export interface CreateRoomInput {
  room_number: string;

  category: RoomCategory;
  room_type: RoomType;

  price_per_night: number;
  capacity: number;
  bed_type: BedType;

  has_balcony: boolean;
  room_view: RoomView;
  amenities: string[];

  description: string;
  images: string[];

  is_active: boolean;
}

export type UpdateRoomInput = Partial<CreateRoomInput>;