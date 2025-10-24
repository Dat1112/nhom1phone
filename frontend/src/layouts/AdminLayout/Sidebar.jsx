import { Link, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="w-64 bg-green-500 text-white min-h-screen p-6">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <ul className="space-y-3">
        <li>
          <Link to="/" className="hover:text-yellow-300">Dashboard</Link>
        </li>
        <li>
          <Link to="/products" className="hover:text-yellow-300">Quản lý sản phẩm</Link>
        </li>
        <li>
          <Link to="/staff" className="hover:text-yellow-300">Quản lý nhân viên</Link>
        </li>
        <li>
          <Link to="/admin/orders" className="hover:text-yellow-300">Quản lý đơn hàng</Link>
        </li>
        {/* Thêm các link khác nếu cần */}
        <li>
          <button
            onClick={handleLogout}
            className="w-full text-left hover:text-red-400"
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
