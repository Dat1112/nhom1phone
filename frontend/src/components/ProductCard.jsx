import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card bg-white shadow-lg hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden">
      <figure className="h-48 bg-gray-100">
        {product.image ? (
          <img
            src={`http://localhost:8080/uploads/${product.image}`}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="h-full w-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </figure>

      <div className="card-body p-4">
        <h3 className="card-title text-lg font-semibold">{product.name}</h3>
        <p className="text-gray-500">{product.category}</p>
        <p className="text-red-600 font-bold">{product.price.toLocaleString()}₫</p>
        <div className="card-actions justify-end">
          <button onClick={() => addToCart(product)} className="btn btn-primary btn-sm">
            🛒 Thêm vào giỏ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
