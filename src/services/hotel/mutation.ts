import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";
import { hotelKeys } from "./queries";
import {
  favoriteToggleResponseSchema,
  type HotelApiItem,
} from "./schema";

export interface ToggleFavoritePayload {
  id: string;
  nextFav: boolean;
}

export const useToggleHotelFavoriteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, nextFav }: ToggleFavoritePayload) => {
      const response = await api.patch(`/hotels/${id}/favorite`, {
        isFavorite: nextFav,
      });
      const parsed = favoriteToggleResponseSchema.safeParse(response.data);
      const serverFav = parsed.success
        ? parsed.data.isFavorite ?? parsed.data.data?.isFavorite
        : undefined;

      return { id, isFavorite: serverFav ?? nextFav };
    },
    onMutate: async ({ id, nextFav }) => {
      await queryClient.cancelQueries({ queryKey: hotelKeys.all });

      const previousHotels = queryClient.getQueryData<HotelApiItem[]>(
        hotelKeys.all
      );

      queryClient.setQueryData<HotelApiItem[]>(hotelKeys.all, (old) =>
        old?.map((hotel) =>
          hotel.id === id ? { ...hotel, isFavorite: nextFav } : hotel
        )
      );

      return { previousHotels };
    },
    onError: (_err, _vars, context) => {
      if (context?.previousHotels) {
        queryClient.setQueryData(hotelKeys.all, context.previousHotels);
      }
    },
    onSettled: (_data, _err, { id }) => {
      void queryClient.invalidateQueries({ queryKey: hotelKeys.all });
      void queryClient.invalidateQueries({ queryKey: hotelKeys.detail(id) });
    },
  });
};