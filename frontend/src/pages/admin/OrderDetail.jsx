import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { getOrderById, updateOrderStatus } from "../../api/orderApi";

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [newStatus, setNewStatus] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await getOrderById(id);
        const data = res.data;
        setOrder(data);

        if (data.items?.length) {
          // Nếu backend chưa populate sản phẩm
          if (!data.items[0].productId?.name) {
            const itemsWithDetails = await Promise.all(
              data.items.map(async (item) => {
                const prod = await axios.get(
                  `http://localhost:5000/api/products/${item.productId}`
                );
                return { ...item, product: prod.data };
              })
            );
            setOrderItems(itemsWithDetails);
          } else {
            // Nếu backend đã populate
            setOrderItems(
              data.items.map((item) => ({
                ...item,
                product: item.productId,
              }))
            );
          }
        }
      } catch (err) {
        console.error("Lỗi khi tải đơn hàng:", err);
      }
    };
    fetchOrder();
  }, [id]);

  const handleUpdate = async () => {
    if (!newStatus) return alert("Vui lòng chọn trạng thái mới");
    try {
      await updateOrderStatus(id, newStatus);
      alert("Cập nhật trạng thái thành công!");
      navigate("/admin/orders");
    } catch (err) {
      console.error(err);
      alert("Lỗi cập nhật trạng thái");
    }
  };

  if (!order)
    return <p className="p-6 text-gray-500 italic">Đang tải đơn hàng...</p>;

  const nextStatuses = {
    "Chờ xác nhận": ["Chờ lấy hàng", "Đã hủy"],
    "Chờ lấy hàng": ["Đang giao hàng", "Đã hủy"],
    "Đang giao hàng": ["Hoàn thành", "Đã hủy"],
    "Hoàn thành": [],
    "Đã hủy": [],
  };

  return (
    <div className="p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
      >
        ← Quay lại
      </button>

      <h2 className="text-2xl font-semibold mb-4">Chi tiết đơn hàng</h2>

      {/* Thông tin đơn hàng */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <p>
          <b>Khách hàng:</b> {order.hoten}
        </p>
        <p>
          <b>Email:</b> {order.email}
        </p>
        <p>
          <b>SĐT:</b> {order.sdt}
        </p>
        <p>
          <b>Địa chỉ:</b> {order.diachi}
        </p>
        <p>
          <b>Trạng thái hiện tại:</b>{" "}
          <span className="text-blue-600">{order.trangthai}</span>
        </p>
        <p>
          <b>Tổng tiền:</b> {order.tongtien?.toLocaleString()}₫
        </p>
        <p>
          <b>Ngày tạo:</b> {new Date(order.ngaytao).toLocaleString()}
        </p>
        {order.ghichu && (
          <p>
            <b>Ghi chú:</b> {order.ghichu}
          </p>
        )}
      </div>

      {/* Danh sách sản phẩm */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h3 className="font-medium mb-3">Sản phẩm trong đơn</h3>
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Ảnh</th>
              <th className="border p-2 text-left">Tên sản phẩm</th>
              <th className="border p-2">Số lượng</th>
              <th className="border p-2">Giá</th>
              <th className="border p-2">Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {orderItems.length > 0 ? (
              orderItems.map((item) => (
                <tr key={item._id}>
                  <td className="border p-2 text-center">
                    <img
                      src={
                        item.product?.image
                          ? `http://localhost:5000/uploads/${item.product.image}`
                          : "/no-image.jpg"
                      }
                      alt={item.product?.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                  </td>
                  <td className="border p-2">{item.product?.name}</td>
                  <td className="border p-2 text-center">{item.quantity}</td>
                  <td className="border p-2 text-right">
                    {item.product?.price?.toLocaleString()}₫
                  </td>
                  <td className="border p-2 text-right">
                    {(item.product?.price * item.quantity)?.toLocaleString()}₫
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="border p-2 text-center text-gray-500">
                  Không có sản phẩm
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Cập nhật trạng thái */}
      <div className="bg-white shadow rounded-lg p-4">
        <h3 className="font-medium mb-2">Cập nhật trạng thái</h3>
        <select
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          className="border p-2 rounded w-full mb-3"
        >
          <option value="">-- Chọn trạng thái mới --</option>
          {nextStatuses[order.trangthai].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <button
          onClick={handleUpdate}
          disabled={!newStatus}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          Cập nhật
        </button>
      </div>
    </div>
  );
}
