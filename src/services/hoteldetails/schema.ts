import { z } from "zod";

export const roomTypeSchema = z.object({
  id: z.string(),
  roomName: z.string(),
  bed: z.number(),
  guestLimit: z.number(),
  roomPrice: z.number(),
  hotelId: z.string(),
});

export const hotelDetailSchema = z.object({
  id: z.string(),
  thumbnail: z.string(),
  images: z.array(z.string()).default([]),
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

export const hotelDetailResponseSchema = z.union([
  hotelDetailSchema,
  z.object({
    data: hotelDetailSchema,
  }),
]);

export const updateHotelFavoriteSchema = z.object({
  isFavorite: z.boolean(),
});

export type HotelRoomType = z.infer<typeof roomTypeSchema>;
export type HotelDetail = z.infer<typeof hotelDetailSchema>;
export type UpdateHotelFavoriteInput = z.infer<typeof updateHotelFavoriteSchema>;