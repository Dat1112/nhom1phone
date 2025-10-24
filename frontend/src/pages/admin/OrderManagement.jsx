import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const StaffOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("Tất cả");
  const navigate = useNavigate(); // Khai báo useNavigate

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/orders");
        setOrders(res.data);
      } catch (err) {
        console.error("Lỗi khi tải đơn hàng:", err);
      }
    };
    fetchOrders();
  }, []);

  const filteredOrders =
    filter === "Tất cả"
      ? orders
      : orders.filter((order) => order.trangthai === filter);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Quản lý đơn hàng</h2>

      {/* Bộ lọc trạng thái */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["Tất cả", "Chờ xác nhận", "Chờ lấy hàng", "Đang giao hàng", "Đã giao"].map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                filter === status
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {status}
            </button>
          )
        )}
      </div>

      {/* Bảng hiển thị đơn hàng */}
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="min-w-full text-sm text-left border-collapse">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="px-4 py-3">Mã đơn</th>
              <th className="px-4 py-3">Họ tên</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Số điện thoại</th>
              <th className="px-4 py-3">Địa chỉ</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Tổng tiền</th>
              <th className="px-4 py-3 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center py-6 text-gray-500">
                  Không có đơn hàng nào
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr
                  key={order._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-2">{order._id.slice(-6)}</td>
                  <td className="px-4 py-2">{order.hoten}</td>
                  <td className="px-4 py-2">{order.email}</td>
                  <td className="px-4 py-2">{order.sdt}</td>
                  <td className="px-4 py-2">{order.diachi}</td>
                  <td
                    className={`px-4 py-2 font-semibold ${
                      order.trangthai === "Đã giao"
                        ? "text-green-600"
                        : order.trangthai === "Đang giao hàng"
                        ? "text-yellow-600"
                        : order.trangthai === "Chờ lấy hàng"
                        ? "text-blue-600"
                        : "text-gray-600"
                    }`}
                  >
                    {order.trangthai}
                  </td>
                  <td className="px-4 py-2">
                    {order.tongtien.toLocaleString()}đ
                  </td>
                  <td className="px-4 py-2 text-center">

                    <button
                      onClick={() => navigate(`/admin/orders/${order._id}`)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffOrders;
