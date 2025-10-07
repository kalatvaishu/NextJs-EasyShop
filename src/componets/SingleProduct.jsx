"use client";
import { QRCodeCanvas } from "qrcode.react";
import React from "react";

const Singleproduct = ({ products }) => {
  console.log(products);

  const productUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/products/${products.id}`
      : `/products/${products.id}`;

  return (
    <div className="max-w-6xl mx-auto mt-10 px-4">
      {/* Product Info */}
      <div className="flex flex-col md:flex-row gap-4 mb-2 p-2 w-full md:w-[800px] mx-auto">
        {/* Image */}
        <div className="md:w-1/2 flex flex-col items-center shadow-lg shadow-orange-400/50 border-t-2 border-r-2 border-gray-400 rounded-2xl">
          <img
            src={products.thumbnail}
            alt={products.title}
            className="w-full h-auto object-cover rounded-md"
          />
        </div>

        {/* Details */}
        <div className="md:w-1/2">
          <p className="text-blue-600 font-semibold mb-1">
            {products.category}
          </p>

          <h1 className="text-xl font-bold text-white mb-2">
            {products.title}
          </h1>

          <p className="text-white mb-2">{products.description}</p>

          <div className="flex items-center mb-2 gap-2">
            <p className="text-blue-600 font-bold text-xl">{products.price}</p>

            {products.discountPercentage && (
              <span className="text-xs text-red-500 line-through">
                $
                {(
                  (products.price * 100) /
                  (100 - products.discountPercentage)
                ).toFixed(2)}
              </span>
            )}
          </div>

          <p className="text-amber-600 mb-1">
            Brand: <span className="font-medium">{products.brand}</span>
          </p>

          {products.rating && (
            <p className="text-yellow-500 font-medium mb-1">
              ⭐ {products.rating}
            </p>
          )}

          <p
            className={`mb-2 font-medium ${
              products.stock > 0 ? "text-green-600" : "text-red-600"
            }`}
          >
            {products.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md shadow-md mb-2 cursor-pointer">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Extra Info */}
      <div className="grid grid-cols-1 mt-10 md:grid-cols-2 gap-4 w-full md:w-[800px] mx-auto mb-10 px-2">
        {/* Meta Info */}
        {products.meta && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Meta Info</h3>
            <ul>
              {Object.entries(products.meta).map(([key, value]) => {
                return (
                  <li key={key} className="mb-1">
                    <span className="font-medium">{key}:</span> {value}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Reviews */}
        {products.reviews && products.reviews.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-2">Reviews</h3>
            <ul className="space-y-2 text-sm">
              {products.reviews.map((review, idx) => (
                <li key={idx} className="border-b pb-1">
                  <p className="font-medium">{review.user}</p>
                  <p className="text-white">{review.comment}</p>
                  <p className="text-yellow-500 text-sm">⭐ {review.rating}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* QR Code */}
        <div>
          <h3 className="text-lg font-semibold mb-2">Scan QR</h3>
          <QRCodeCanvas
            value={productUrl}
            size={100}
            bgColor="#fff"
            fgColor="#000"
            level="H"
            includeMargin={true}
            className="border p-1 rounded shadow-sm"
          />
        </div>

        {/* Tags */}
        {products.tags && products.tags.length > 0 && (
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-2">Tags</h3>
            <div className="flex flex-wrap gap-1 text-sm">
              {products.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-gray-200 text-gray-700 px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Singleproduct;
