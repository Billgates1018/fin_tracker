import { z } from 'zod';

export const registerSchema = z.object({
  username: z.string()
    .min(4, "Username must be at least 4 characters")
    .regex(/^[a-z].*$/, "Username must start with a lowercase letter")
    .refine((value) => value.length >= 4, {
      message: "Username must contain at least three additional characters",
    }),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/, "Must contain an uppercase letter, a number, and a special character"),
});

export const loginSchema = z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
});

export type RegisterSchema = z.infer<typeof registerSchema>;
export type LoginSchema = z.infer<typeof loginSchema>;
