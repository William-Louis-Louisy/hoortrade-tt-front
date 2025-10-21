"use client";
import toast from "react-hot-toast";
import Loader from "@/components/Loader";
import { Product } from "@/lib/api/products";
import { useAuth } from "@/lib/hooks/useAuth";
import { HandWavingIcon } from "@phosphor-icons/react";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import React, { useEffect, useMemo, useState } from "react";
import ProductsList from "@/components/products/ProductsList";
import ConfirmModal from "@/components/products/ConfirmModal";
import ProductsGrid from "@/components/products/ProductsGrid";
import ProductFormModal from "@/components/products/ProductFormModal";
import { useDeleteProduct, useProducts } from "@/lib/hooks/useProducts";
import ProductsDisplayTabs, {
  DisplayMode,
} from "@/components/products/ProductsDisplayTabs";

export default function ProductsPage() {
  const { user, isLoading: authLoading, error: authError } = useAuth(true);
  const { data, isLoading, error } = useProducts();
  const deleteMutation = useDeleteProduct();
  const [displayMode, setDisplayMode] = useState<DisplayMode>("list");
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editing, setEditing] = useState<Product | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [toDeleteId, setToDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (authError) toast.error("Unable to load session.");
  }, [authError]);

  const onAdd = () => {
    setEditing(null);
    setFormMode("create");
    setFormOpen(true);
  };

  const onEdit = (p: Product) => {
    setEditing(p);
    setFormMode("edit");
    setFormOpen(true);
  };

  const onAskDelete = (id: string) => {
    setToDeleteId(id);
    setConfirmOpen(true);
  };

  const onConfirmDelete = async () => {
    if (!toDeleteId) return;
    try {
      await deleteMutation.mutateAsync({ productId: toDeleteId });
      toast.success("Product deleted");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      toast.error(message || "Delete failed");
    } finally {
      setConfirmOpen(false);
      setToDeleteId(null);
    }
  };

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }),
    []
  );

  if (authLoading) return <Loader />;

  if (!user) return null;

  return (
    <MaxWidthWrapper className="min-h-screen space-y-6">
      <div className="flex items-center gap-4 rounded-r-full 3xl:rounded-full bg-foreground w-fit pl-5 pr-2 py-2 -ml-4 lg:-ml-20">
        <h1 className="text-xl text-background font-semibold">
          Welcome {user.name}
        </h1>
        <span className="size-10 bg-background rounded-full flex items-center justify-center">
          <HandWavingIcon size={24} />
        </span>
      </div>

      {!data?.length ? (
        <div className="flex items-center justify-between">
          <p className="text-sm text-neutral">No products yet.</p>
          <button
            type="button"
            onClick={onAdd}
            className="rounded-md bg-accent px-3 py-2 text-sm font-semibold text-background shadow-sm hover:bg-accent/80 cursor-pointer"
          >
            Add new product
          </button>
        </div>
      ) : (
        <div className="sm:flex sm:items-center md:justify-between sm:gap-4">
          <div className="sm:flex-auto sm:w-1/2">
            <h1 className="text-base font-semibold leading-6">Products</h1>
            <p className="mt-2 text-sm text-neutral">
              A list of all your products including their name, description,
              category, stock and price.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex gap-4">
            <ProductsDisplayTabs
              selectedMode={displayMode}
              setMode={setDisplayMode}
            />
            <button
              type="button"
              onClick={onAdd}
              className="block rounded-md bg-accent px-3 py-2 text-center text-sm font-semibold text-background shadow-sm hover:bg-accent/80 cursor-pointer"
            >
              Add product
            </button>
          </div>
        </div>
      )}

      {/* Products Display */}
      {displayMode === "list" && (
        <ProductsList
          data={data || []}
          loading={isLoading}
          errorMessage={error?.message}
          onEdit={onEdit}
          onDelete={onAskDelete}
          formatPrice={(price) => formatter.format(price)}
        />
      )}
      {displayMode === "grid" && (
        <ProductsGrid
          data={data || []}
          loading={isLoading}
          errorMessage={error?.message}
          onEdit={onEdit}
          onDelete={onAskDelete}
          formatPrice={(price) => formatter.format(price)}
        />
      )}

      {/* Product Form Modal */}
      <ProductFormModal
        open={formOpen}
        mode={formMode}
        onClose={() => setFormOpen(false)}
        productId={editing?._id}
        initialValues={
          editing
            ? {
                name: editing.name,
                description: editing.description,
                price: editing.price,
                image: editing.image,
                category: editing.category,
                stock: editing.stock,
              }
            : undefined
        }
      />
      {/* Confirm Modal */}
      <ConfirmModal
        open={confirmOpen}
        title="Delete product"
        description="Please note that this action is irreversible. Are you sure you want to delete this product?"
        cancelText="Cancel"
        confirmText="Delete"
        onConfirm={onConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </MaxWidthWrapper>
  );
}
