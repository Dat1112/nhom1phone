import React, { useState } from "react";
import { useCart } from "../../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const CheckoutPage = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    hoten: "",
    email: "",
    diachi: "",
    sdt: "",
    ghichu: "",
  });

  const [loading, setLoading] = useState(false);

  const tongtien = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOrder = async () => {
    if (cart.length === 0) {
      alert("🛒 Giỏ hàng trống!");
      return;
    }

    const { hoten, email, diachi, sdt } = formData;
    if (!hoten || !email || !diachi || !sdt) {
      alert("⚠️ Vui lòng điền đầy đủ thông tin giao hàng!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ Bạn cần đăng nhập trước khi đặt hàng!");
        navigate("/login");
        return;
      }

      setLoading(true);

      const decoded = jwtDecode(token);
      const uid = decoded.id || decoded._id || decoded.uid;

      const orderData = {
        uid,
        ...formData,
        tongtien,
        trangthai: "Chờ xác nhận",
        items: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
        })),
      };

      const response = await axios.post(
        "http://localhost:8080/api/orders",
        orderData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.status === 200 || response.status === 201) {
        alert("✅ Đặt hàng thành công!");
        clearCart();
        navigate("/orders"); // gợi ý thêm trang xem đơn hàng
      } else {
        throw new Error("Phản hồi không hợp lệ từ server.");
      }
    } catch (err) {
      console.error("❌ Lỗi đặt hàng:", err);
      alert("Đặt hàng thất bại, vui lòng thử lại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-6 mt-10">
      <h2 className="text-2xl font-bold mb-4">🧾 Thông tin đặt hàng</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="hoten"
          placeholder="Họ và tên"
          value={formData.hoten}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="sdt"
          placeholder="Số điện thoại"
          value={formData.sdt}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
        <input
          type="text"
          name="diachi"
          placeholder="Địa chỉ giao hàng"
          value={formData.diachi}
          onChange={handleChange}
          className="input input-bordered w-full"
          required
        />
      </div>

      <textarea
        name="ghichu"
        placeholder="Ghi chú thêm (nếu có)"
        value={formData.ghichu}
        onChange={handleChange}
        className="textarea textarea-bordered w-full mt-4"
      />

      <div className="mt-6 text-right text-xl font-semibold">
        Tổng tiền:{" "}
        <span className="text-red-600">
          {tongtien.toLocaleString()}₫
        </span>
      </div>

      <button
        onClick={handleOrder}
        disabled={loading}
        className={`btn btn-primary w-full mt-6 ${loading ? "loading" : ""}`}
      >
        {loading ? "Đang xử lý..." : "Xác nhận đặt hàng"}
      </button>
    </div>
  );
};

export default CheckoutPage;
