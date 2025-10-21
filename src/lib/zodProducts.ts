import { z } from "zod";

export const ProductSchema = z.object({
  name: z
    .string()
    .min(2, "At least 2 characters")
    .max(120, "At most 120 characters"),
  description: z
    .string()
    .min(2, "At least 2 characters")
    .max(500, "At most 500 characters"),
  price: z.number().min(0, "Must be a positive number"),
  image: z.url("Invalid URL").min(1),
  category: z
    .string()
    .min(2, "At least 2 characters")
    .max(120, "At most 120 characters"),
  stock: z.number().int().min(0, "Must be a positive integer"),
});

export type ProductFormValues = z.infer<typeof ProductSchema>;
