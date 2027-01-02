import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  api,
  clearStoredToken,
  setStoredToken,
} from "../api";
import { meQueryOptions } from "./queries";
import { authResponseSchema } from "./schema";
import type { AuthUser, ILoginPayLoad, IRegisterPayLoad } from "./type";

export const getAuthErrorMessage = (error: unknown, fallback: string) => {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as
      | { error?: string; message?: string }
      | undefined;
    return data?.error || data?.message || error.message || fallback;
  }
  return error instanceof Error ? error.message : fallback;
};

const extractToken = (raw: unknown): string | undefined => {
  const parsed = authResponseSchema.safeParse(raw);
  if (!parsed.success) return undefined;
  return (
    parsed.data.token ??
    parsed.data.accessToken ??
    parsed.data.data?.token ??
    parsed.data.data?.accessToken
  );
};

const extractUser = (raw: unknown): AuthUser | null => {
  const parsed = authResponseSchema.safeParse(raw);
  if (!parsed.success) return null;
  return parsed.data.user ?? parsed.data.data?.user ?? null;
};

export interface AuthMutationResult {
  token?: string;
  user: AuthUser | null;
}

const syncAuthState = (
  raw: unknown,
  queryClient: ReturnType<typeof useQueryClient>
): AuthMutationResult => {
  const token = extractToken(raw);
  if (token) {
    setStoredToken(token);
  }

  const user = extractUser(raw);
  if (user) {
    queryClient.setQueryData(meQueryOptions.queryKey, user);
  } else {
    void queryClient.invalidateQueries({ queryKey: meQueryOptions.queryKey });
  }

  return { token, user };
};

export const useLoginMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ILoginPayLoad) => {
      const response = await api.post("/auth/login", payload);
      return syncAuthState(response.data, queryClient);
    },
  });
};

export const useRegisterMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: IRegisterPayLoad) => {
      const response = await api.post("/auth/register", payload);
      return syncAuthState(response.data, queryClient);
    },
  });
};

export const useLogoutMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      
    },
    onSettled: () => {
      clearStoredToken();
      queryClient.setQueryData(meQueryOptions.queryKey, null);
      queryClient.removeQueries({ queryKey: meQueryOptions.queryKey });
    },
  });
};