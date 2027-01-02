import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../api";
import { hotelKeys } from "../hotel/queries";
import { hotelDetailKeys } from "./queries";
import {
  updateHotelFavoriteSchema,
  type HotelDetail,
  type UpdateHotelFavoriteInput,
} from "./schema";

export interface ToggleHotelFavoriteVariables
  extends UpdateHotelFavoriteInput {
  id: string;
}

export const useToggleHotelFavoriteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, isFavorite }: ToggleHotelFavoriteVariables) => {
      const payload = updateHotelFavoriteSchema.parse({ isFavorite });
      await api.patch(`/hotels/${encodeURIComponent(id)}/favorite`, payload);
      return { id, isFavorite: payload.isFavorite };
    },
    onMutate: async ({ id, isFavorite }) => {
      await queryClient.cancelQueries({ queryKey: hotelDetailKeys.byId(id) });

      const previousDetail = queryClient.getQueryData<HotelDetail>(
        hotelDetailKeys.byId(id)
      );

      queryClient.setQueryData<HotelDetail>(hotelDetailKeys.byId(id), (old) =>
        old ? { ...old, isFavorite } : old
      );

      return { previousDetail };
    },
    onError: (_err, { id }, context) => {
      if (context?.previousDetail) {
        queryClient.setQueryData(
          hotelDetailKeys.byId(id),
          context.previousDetail
        );
      }
    },
    onSettled: (_data, _err, { id }) => {
      void queryClient.invalidateQueries({ queryKey: hotelDetailKeys.byId(id) });
      void queryClient.invalidateQueries({ queryKey: hotelKeys.all });
    },
  });
};