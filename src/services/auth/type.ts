import type z from "zod";
import type { authResponseSchema, meSchema, userSchema } from "./schema";

export interface ILoginPayLoad {
  email: string;
  password: string;
}

export interface IRegisterPayLoad extends ILoginPayLoad {
  username: string;
}

export type AuthUser = z.infer<typeof userSchema>;
export type MeResponse = z.infer<typeof meSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;