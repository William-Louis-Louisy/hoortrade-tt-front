"use client";
import toast from "react-hot-toast";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { XIcon } from "@phosphor-icons/react";
import ErrorFeedback from "../forms/ErrorFeedback";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductFormValues, ProductSchema } from "@/lib/zodProducts";
import { useCreateProduct, useUpdateProduct } from "@/lib/hooks/useProducts";

type Mode = "create" | "edit";

interface ProductFormModalProps {
  open: boolean;
  mode: Mode;
  onClose: () => void;
  productId?: string;
  initialValues?: Partial<ProductFormValues>;
}

export default function ProductFormModal({
  open,
  mode,
  onClose,
  productId,
  initialValues,
}: ProductFormModalProps) {
  const isEdit = mode === "edit";

  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct(productId || "");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProductFormValues>({
    resolver: zodResolver(ProductSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      image: "",
      category: "",
      stock: 0,
      ...initialValues,
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        name: initialValues?.name ?? "",
        description: initialValues?.description ?? "",
        price: initialValues?.price ?? 0,
        image: initialValues?.image ?? "",
        category: initialValues?.category ?? "",
        stock: initialValues?.stock ?? 0,
      });
    }
  }, [open, initialValues, reset]);

  if (!open) return null;

  async function onSubmit(values: ProductFormValues) {
    try {
      if (isEdit && productId && updateMutation) {
        await updateMutation.mutateAsync(values);
        toast.success("Product updated");
      } else {
        await createMutation.mutateAsync(values);
        toast.success("Product created");
      }
      onClose();
      reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === "string"
          ? err
          : "Unknown error";
      toast.error(message || (isEdit ? "Update failed" : "Create failed"));
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex flex-col items-center justify-end md:justify-center bg-black/30 pt-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="w-full max-w-lg rounded-t-xl md:rounded-xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 id="product-modal-title" className="text-lg font-semibold">
            {isEdit ? "Edit product" : "Add new product"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-gray-500 hover:text-black"
          >
            <XIcon size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-2 overflow-y-auto max-h-[60vh]">
            {/* NAME INPUT */}
            <div>
              <label className="block text-sm font-medium leading-6 text-neutral">
                Name
              </label>
              <div className="mt-1">
                <input
                  {...register("name")}
                  className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                  placeholder="Product name"
                />
              </div>
              <ErrorFeedback errors={errors.name} />
            </div>

            {/* DESCRIPTION INPUT */}
            <div>
              <label className="block text-sm font-medium leading-6 text-neutral">
                Description
              </label>
              <div className="mt-1">
                <textarea
                  {...register("description")}
                  className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                  rows={3}
                  placeholder="Short description"
                />
              </div>
              <ErrorFeedback errors={errors.description} />
            </div>

            {/* CATEGORY INPUT */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium leading-6 text-neutral">
                  Category
                </label>
                <div className="mt-1">
                  <input
                    {...register("category")}
                    className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                    placeholder="Category"
                  />
                </div>
                <ErrorFeedback errors={errors.category} />
              </div>

              {/* IMAGE INPUT */}
              <div>
                <label className="block text-sm font-medium leading-6 text-neutral">
                  Image URL
                </label>
                <div className="mt-1">
                  <input
                    {...register("image")}
                    className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                    placeholder="https://..."
                  />
                </div>
                <ErrorFeedback errors={errors.image} />
              </div>
            </div>

            {/* STOCK INPUT */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium leading-6 text-neutral">
                  Stock
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    {...register("stock", { valueAsNumber: true })}
                    className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                    min={0}
                    step={1}
                  />
                </div>
                <ErrorFeedback errors={errors.stock} />
              </div>

              {/* PRICE INPUT */}
              <div>
                <label className="block text-sm font-medium leading-6 text-neutral">
                  Price (€)
                </label>
                <div className="mt-1">
                  <input
                    type="number"
                    step="0.01"
                    min={0}
                    {...register("price", { valueAsNumber: true })}
                    className="block w-full rounded-md px-3 py-1.5 border border-neutral shadow-sm ring-0 placeholder:text-gray-400 sm:text-sm sm:leading-6"
                  />
                </div>
                <ErrorFeedback errors={errors.price} />
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-end gap-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border px-5 py-1.5 text-sm font-semibold leading-6 shadow-sm cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isSubmitting ||
                createMutation.isPending ||
                updateMutation.isPending
              }
              className="rounded-md border border-accent bg-accent px-5 py-1.5 text-sm font-semibold leading-6 text-background shadow-sm hover:bg-accent/80 cursor-pointer disabled:opacity-50"
            >
              {isEdit ? "Save changes" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
