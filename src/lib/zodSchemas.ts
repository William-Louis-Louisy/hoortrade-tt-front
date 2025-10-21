import { z } from "zod";

export const LoginSchema = z.object({
  email: z.email("This email is invalid"),
  password: z.string().min(8, "At least 8 characters"),
});

export const SignupSchema = z
  .object({
    name: z.string().min(2, "At least 2 characters").max(120),
    email: z.email("This email is invalid"),
    password: z.string().min(8, "At least 8 characters"),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords don't match",
    path: ["confirm"],
  });

export type LoginForm = z.infer<typeof LoginSchema>;
export type SignupForm = z.infer<typeof SignupSchema>;
