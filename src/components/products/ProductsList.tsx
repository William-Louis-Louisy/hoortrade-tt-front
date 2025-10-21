"use client";
import React from "react";
import Loader from "../Loader";
import type { Product } from "@/lib/api/products";

export interface ProductsListProps {
  data: Product[];
  loading: boolean;
  errorMessage?: string;
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
  formatPrice?: (price: number) => string;
}

export default function ProductsList({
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
    <div>
      <div className="mt-8 flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <table className="min-w-full divide-y divide-gray-300">
              <thead>
                <tr>
                  <th
                    scope="col"
                    className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold sm:pl-0"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold"
                  >
                    Description
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold"
                  >
                    Category
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold"
                  >
                    Stock
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3.5 text-left text-sm font-semibold"
                  >
                    Price
                  </th>
                  <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                    <span className="sr-only">Edit</span>
                    <span className="sr-only">Delete</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data.map((product) => (
                  <tr key={product._id}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium sm:pl-0">
                      {product.name}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral">
                      {product.description}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral">
                      {product.category}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral">
                      {product.stock}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-neutral">
                      {formatPrice(product.price)}
                    </td>
                    <td className="relative inline-flex items-center gap-2 whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                      <button
                        onClick={() => onEdit(product)}
                        className="text-blue-600 hover:text-blue-900 px-2 cursor-pointer"
                      >
                        Edit<span className="sr-only">, {product.name}</span>
                      </button>
                      <button
                        onClick={() => onDelete(product._id)}
                        className="text-red-600 hover:text-red-900 px-2 cursor-pointer"
                      >
                        Delete<span className="sr-only">, {product.name}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
