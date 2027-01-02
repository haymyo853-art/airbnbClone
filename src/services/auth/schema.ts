import z from "zod";

export const userSchema = z.object({
  id: z.union([z.number(), z.string()]),
  username: z.string().optional(),
  name: z.string().optional(),
  email: z.string().email(),
  createdAt: z.string().optional(),
});

export const meSchema = z.object({
  user: userSchema,
});

export const authResponseSchema = z.object({
  token: z.string().optional(),
  accessToken: z.string().optional(),
  data: z
    .object({
      token: z.string().optional(),
      accessToken: z.string().optional(),
      user: userSchema.optional(),
    })
    .optional(),
  user: userSchema.optional(),
});