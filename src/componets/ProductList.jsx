"use client";
import { useRouter } from "next/navigation";
import React from "react";

const ProductList = ({ products }) => {
  const router = useRouter();
  // console.log(router)
  return (
    <div className="grid gap-6 p-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 border"
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-48 object-cover rounded-t-2xl"
          />

          <div className="p-4 flex flex-col items-center text-center gap-3">
            <h2 className="text-lg font-semibold line-clamp-2">
              {product.title}
            </h2>
            <p className="text-gray-600 font-medium">Price: ${product.price}</p>

            <button
              className="mt-2 px-5 py-2 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition cursor-pointer"
              onClick={() => router.push(`/products/${product.id}`)}
            >
              View More
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
