import { queryOptions } from "@tanstack/react-query";
import { api } from "../api";
import {
  hotelListResponseSchema,
  hotelSchema,
  type HotelApiItem,
} from "./schema";

export const hotelKeys = {
  all: ["hotels"] as const,
  detail: (id: string) => ["hotels", id] as const,
};

export const fetchHotels = async (): Promise<HotelApiItem[]> => {
  const response = await api.get("/hotels");
  const parsed = hotelListResponseSchema.safeParse(response.data);

  if (!parsed.success) {
    return Array.isArray(response.data) ? (response.data as HotelApiItem[]) : [];
  }

  return Array.isArray(parsed.data) ? parsed.data : parsed.data.data;
};

export const fetchHotelById = async (id: string): Promise<HotelApiItem> => {
  const response = await api.get(`/hotels/${id}`);
  const raw =
    response.data && typeof response.data === "object" && "data" in response.data
      ? (response.data as { data: unknown }).data
      : response.data;

  const parsed = hotelSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error("Invalid hotel response format");
  }

  return parsed.data;
};

export const hotelsQueryOptions = queryOptions({
  queryKey: hotelKeys.all,
  queryFn: fetchHotels,
  staleTime: 1000 * 60 * 5,
  retry: 1,
});

export const hotelDetailQueryOptions = (id: string) =>
  queryOptions({
    queryKey: hotelKeys.detail(id),
    queryFn: () => fetchHotelById(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });