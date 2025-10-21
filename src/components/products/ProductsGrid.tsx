import React from "react";
import Image from "next/image";
import Loader from "../Loader";
import { ProductsListProps } from "./ProductsList";

export default function ProductsGrid({
  data,
  loading,
  errorMessage,
  onEdit,
  onDelete,
  formatPrice = (price) => price.toFixed(2),
}: ProductsListProps) {
  if (loading) return <Loader />;
  if (errorMessage)
    return (
      <p className="text-red-600">Failed to load products: {errorMessage}</p>
    );

  return (
    <div className="mx-auto max-w-2xl lg:max-w-7xl">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {data.map((product) => (
          <div
            key={product._id}
            className="group relative bg-element rounded-b-md"
          >
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-t-md lg:aspect-none group-hover:opacity-75 lg:h-80 duration-200">
              <Image
                alt={product.description}
                src={product.image}
                className="h-full w-full object-cover object-center lg:h-full lg:w-full"
                unoptimized
                width={500}
                height={500}
              />
            </div>

            <div className="mt-4 flex flex-col space-y-2">
              <div className="flex flex-col px-4">
                <div className="flex justify-between">
                  <h3 className="text-sm text-gray-700">{product.name}</h3>
                  <p className="text-sm font-medium text-gray-900">
                    {formatPrice(product.price)}
                  </p>
                </div>
                <p className="mt-1 text-sm text-gray-500 truncate">
                  {product.description}
                </p>
              </div>

              <div className="pt-2 flex flex-col border-t border-gray-200">
                <div className="flex items-baseline justify-between px-4">
                  <p className="text-xs text-background font-medium bg-gray-900 px-2 py-1 rounded-md">
                    {product.category}
                  </p>

                  {product.stock > 0 ? (
                    <p className="text-xs font-medium text-gray-900">
                      <span className="font-light">In stock: </span>
                      {product.stock}
                    </p>
                  ) : (
                    <p className="text-xs text-background font-medium bg-red-600 px-2 py-1 rounded-md">
                      Out of stock
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 mt-2 border-t border-gray-200 text-sm">
                  <button
                    onClick={() => onDelete(product._id)}
                    className="text-red-600 hover:text-red-900 px-2 cursor-pointer rounded-bl-md border-r border-gray-200 hover:bg-gray-200 duration-200"
                  >
                    Delete<span className="sr-only">, {product.name}</span>
                  </button>
                  <button
                    onClick={() => onEdit(product)}
                    className="text-blue-600 hover:text-blue-900 px-3 py-2 cursor-pointer rounded-br-md hover:bg-gray-200 duration-200"
                  >
                    Edit<span className="sr-only">, {product.name}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
