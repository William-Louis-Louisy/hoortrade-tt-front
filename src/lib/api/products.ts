import { apiFetch } from "./client";

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateProductPayload = Omit<
  Product,
  "_id" | "createdAt" | "updatedAt"
>;
export type UpdateProductPayload = Partial<CreateProductPayload>;

export const getProducts = () =>
  apiFetch<Product[]>("/retrieve-products", { cache: "no-store" });

export const getProductById = (productId: string) =>
  apiFetch<Product>(`/retrieve-product/${productId}`, { cache: "no-store" });

export const createProduct = (payload: CreateProductPayload) =>
  apiFetch<Product>("/create-product", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const updateProduct = (
  productId: string,
  payload: UpdateProductPayload
) =>
  apiFetch<Product>(`/update-product/${productId}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });

export const deleteProduct = (productId: string) =>
  apiFetch<{ message: string }>(`/delete-product/${productId}`, {
    method: "DELETE",
  });

export const productKeys = {
  all: ["products"] as const,
  list: () => [...productKeys.all, "list"] as const,
  detail: (id: string) => [...productKeys.all, "detail", id] as const,
};
