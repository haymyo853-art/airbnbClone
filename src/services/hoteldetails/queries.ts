import { queryOptions } from "@tanstack/react-query";
import { api } from "../api";
import { hotelDetailResponseSchema, type HotelDetail } from "./schema";

export const hotelDetailKeys = {
  all: ["hotel-details"] as const,
  byId: (id: string) => ["hotel-details", id] as const,
};

export const fetchHotelDetail = async (id: string): Promise<HotelDetail> => {
  const response = await api.get(`/hotels/${encodeURIComponent(id)}`);
  const parsed = hotelDetailResponseSchema.safeParse(response.data);

  if (!parsed.success) {
    throw new Error("Invalid hotel detail response format");
  }

  return "data" in parsed.data ? parsed.data.data : parsed.data;
};

export const hotelDetailQueryOptions = (id: string) =>
  queryOptions({
    queryKey: hotelDetailKeys.byId(id),
    queryFn: () => fetchHotelDetail(id),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });