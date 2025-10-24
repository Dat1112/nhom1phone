import React from "react";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert("Giỏ hàng trống!");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Vui lòng đăng nhập trước khi đặt hàng!");
      navigate("/login");
      return;
    }

    try {
      // Gửi tạm giỏ hàng sang trang checkout
      navigate("/cart/checkout", {
        state: {
          items: cart.map((item) => ({
            productId: item._id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          total,
        },
      });
    } catch (error) {
      console.error(error);
      alert("Có lỗi xảy ra khi đặt hàng.");
    }
  };

  if (cart.length === 0) {
    return <div className="text-center mt-10 text-gray-500">🛒 Giỏ hàng trống.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Giỏ hàng của bạn</h2>
      <div className="space-y-4">
        {cart.map((item) => (
          <div key={item._id} className="card shadow-md p-4 flex items-center gap-4">
            <img
              src={`http://localhost:8080/uploads/${item.image}`}
              alt={item.name}
              className="w-24 h-24 object-cover rounded"
            />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-500">{item.price.toLocaleString()}₫</p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  className="btn btn-xs"
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="btn btn-xs"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item._id)}
              className="btn btn-sm btn-error text-white"
            >
              Xóa
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <p className="text-lg font-bold text-red-600">
          Tổng cộng: {total.toLocaleString()}₫
        </p>
        <button onClick={clearCart} className="btn btn-outline btn-error">
          Xóa tất cả
        </button>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={handleCheckout}
          className="btn btn-primary text-black py-2 px-6 rounded-lg"
        >
          Thanh toán
        </button>
      </div>
    </div>
  );
};

export default Cart;
