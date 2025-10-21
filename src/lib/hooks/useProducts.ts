"use client";
import {
  productKeys,
  getProducts,
  createProduct,
  deleteProduct,
  getProductById,
  updateProduct,
  type Product,
  type CreateProductPayload,
  type UpdateProductPayload,
} from "../api/products";
import type { ApiError } from "../api/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useProducts() {
  return useQuery<Product[], ApiError>({
    queryKey: productKeys.list(),
    queryFn: getProducts,
    staleTime: 30_000,
  });
}

export function useProduct(productId: string | undefined) {
  return useQuery<Product, ApiError>({
    queryKey: productKeys.detail(productId || "unknown"),
    queryFn: () => getProductById(productId as string),
    enabled: !!productId,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation<Product, ApiError, CreateProductPayload>({
    mutationFn: createProduct,
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: productKeys.list() });
    },
  });
}

export function useUpdateProduct(productId: string) {
  const qc = useQueryClient();
  return useMutation<Product, ApiError, UpdateProductPayload>({
    mutationFn: (payload) => updateProduct(productId, payload),
    onSuccess: async (updated) => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: productKeys.list() }),
        qc.invalidateQueries({ queryKey: productKeys.detail(productId) }),
      ]);
      qc.setQueryData(productKeys.detail(productId), updated);
    },
  });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation<
    { message: string },
    ApiError,
    { productId: string },
    { prev?: Product[] }
  >({
    mutationFn: ({ productId }) => deleteProduct(productId),
    onMutate: async ({ productId }) => {
      await qc.cancelQueries({ queryKey: productKeys.list() });
      const prev = qc.getQueryData<Product[]>(productKeys.list());
      if (prev) {
        qc.setQueryData<Product[]>(
          productKeys.list(),
          prev.filter((p) => p._id !== productId)
        );
      }
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      if (ctx?.prev) qc.setQueryData(productKeys.list(), ctx.prev);
    },
    onSettled: async () => {
      await qc.invalidateQueries({ queryKey: productKeys.list() });
    },
  });
}
