import axios from "axios";
import { queryOptions } from "@tanstack/react-query";
import { api, clearStoredToken, getStoredToken } from "../api";
import { meSchema } from "./schema";
import type { AuthUser } from "./type";

export const fetchCurrentUser = async (): Promise<AuthUser | null> => {
  const token = getStoredToken();
  if (!token) return null;

  try {
    const response = await api.get("/auth/me");
    const raw = response.data;
    const parsed = meSchema.safeParse(raw);

    if (parsed.success) {
      return parsed.data.user;
    }

    const directUser = meSchema.safeParse({ user: raw });
    if (directUser.success) {
      return directUser.data.user;
    }

    return null;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      clearStoredToken();
      return null;
    }
    throw error;
  }
};

export const meQueryOptions = queryOptions({
  queryKey: ["auth", "me"],
  queryFn: fetchCurrentUser,
  staleTime: 1000 * 60 * 5,
  retry: false,
});