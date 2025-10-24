import { useEffect, useState } from "react";
import {
  getAllStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} from "../../api/staffApi";

export default function StaffManagement() {
  const [staffList, setStaffList] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phone: "",
    address: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Lấy danh sách nhân viên
  const fetchStaff = async () => {
    try {
      setLoading(true);
      const { data } = await getAllStaff();
      setStaffList(data);
    } catch (err) {
      console.error("Error fetching staff:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // ✅ Xử lý nhập form
  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ✅ Thêm / Sửa nhân viên
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateStaff(editingId, formData);
      } else {
        await createStaff(formData);
      }
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
      });
      setEditingId(null);
      fetchStaff();
    } catch (err) {
      console.error("Save staff failed:", err);
    }
  };

  // ✅ Chỉnh sửa nhân viên
  const handleEdit = (staff) => {
    setFormData({
      firstName: staff.firstName,
      lastName: staff.lastName,
      email: staff.email,
      password: "",
      phone: staff.phone || "",
      address: staff.address || "",
    });
    setEditingId(staff._id);
  };

  // ✅ Xóa nhân viên
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc muốn xóa nhân viên này không?")) {
      try {
        await deleteStaff(id);
        fetchStaff();
      } catch (err) {
        console.error("Delete failed:", err);
      }
    }
  };

  return (
    <div className="p-6 bg-base-200 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý nhân viên</h1>

      {/* Form thêm/sửa */}
      <form
        onSubmit={handleSubmit}
        className="bg-base-100 shadow-md rounded-lg p-4 mb-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            name="firstName"
            placeholder="Họ"
            value={formData.firstName}
            onChange={handleChange}
            className="input input-bordered"
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Tên"
            value={formData.lastName}
            onChange={handleChange}
            className="input input-bordered"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="input input-bordered"
            required
          />
          <input
            type="password"
            name="password"
            placeholder={editingId ? "Để trống nếu không đổi" : "Mật khẩu"}
            value={formData.password}
            onChange={handleChange}
            className="input input-bordered"
            required={!editingId}
          />
          <input
            type="text"
            name="phone"
            placeholder="Số điện thoại"
            value={formData.phone}
            onChange={handleChange}
            className="input input-bordered"
          />
          <input
            type="text"
            name="address"
            placeholder="Địa chỉ"
            value={formData.address}
            onChange={handleChange}
            className="input input-bordered"
          />
        </div>

        <button type="submit" className="btn btn-primary mt-4 w-full">
          {editingId ? "Cập nhật" : "Thêm nhân viên"}
        </button>
      </form>

      {/* Danh sách nhân viên */}
      <div className="overflow-x-auto">
        {loading ? (
          <p>Đang tải...</p>
        ) : (
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Họ và tên</th>
                <th>Email</th>
                <th>Điện thoại</th>
                <th>Địa chỉ</th>
                <th>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map((s) => (
                <tr key={s._id}>
                  <td>{s.firstName} {s.lastName}</td>
                  <td>{s.email}</td>
                  <td>{s.phone || "-"}</td>
                  <td>{s.address || "-"}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-warning mr-2"
                      onClick={() => handleEdit(s)}
                    >
                      Sửa
                    </button>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => handleDelete(s._id)}
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
              {staffList.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center">
                    Chưa có nhân viên nào
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
