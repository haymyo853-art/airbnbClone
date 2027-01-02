import { z } from "zod";

export const roomTypeSchema = z.object({
  id: z.string(),
  roomName: z.string(),
  bed: z.number(),
  guestLimit: z.number(),
  roomPrice: z.number(),
  hotelId: z.string(),
});

export const hotelSchema = z.object({
  id: z.string(),
  thumbnail: z.string(),
  images: z.array(z.string()).optional(),
  price: z.number(),
  location: z.string(),
  title: z.string(),
  description: z.string().optional(),
  rating: z.number(),
  address: z.string().optional(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  roomTypes: z.array(roomTypeSchema).optional(),
  isFavorite: z.boolean().optional(),
  isGuestFavorite: z.boolean().optional(),
});

export const hotelListResponseSchema = z.union([
  z.array(hotelSchema),
  z.object({
    data: z.array(hotelSchema),
  }),
]);

export const favoriteToggleResponseSchema = z.object({
  id: z.string().optional(),
  isFavorite: z.boolean().optional(),
  data: z
    .object({
      id: z.string().optional(),
      isFavorite: z.boolean().optional(),
    })
    .optional(),
});

export type RoomTypeItem = z.infer<typeof roomTypeSchema>;
export type HotelApiItem = z.infer<typeof hotelSchema>;
export type HotelListResponse = z.infer<typeof hotelListResponseSchema>;
export type FavoriteToggleResponse = z.infer<typeof favoriteToggleResponseSchema>;