import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Admin / Staff Panel</h1>
        <div className="bg-white p-4 rounded-lg shadow">
          {/* Outlet để render các trang con */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
