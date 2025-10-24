import React, { useEffect, useState } from "react";
import { getSuppliers, deleteSupplier } from "../api/supplierApi";
import toast from "react-hot-toast";

const SupplierList = () => {
  const [suppliers, setSuppliers] = useState([]);

  const fetchSuppliers = async () => {
    try {
      const res = await getSuppliers();
      setSuppliers(res.data);
    } catch (err) {
      toast.error("Lỗi khi tải danh sách nhà cung cấp");
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Xóa nhà cung cấp này?")) return;
    try {
      await deleteSupplier(id);
      toast.success("Đã xóa nhà cung cấp");
      fetchSuppliers();
    } catch (err) {
      toast.error("Lỗi khi xóa");
    }
  };

  return (
    <div>
      <h3 className="font-semibold mb-2">Danh sách nhà cung cấp</h3>
      {suppliers.length === 0 ? (
        <p className="text-gray-500">Chưa có nhà cung cấp nào.</p>
      ) : (
        <ul className="list-disc pl-5">
          {suppliers.map((s) => (
            <li key={s._id} className="flex justify-between items-center mb-2">
              <div>
                <strong>{s.name}</strong> — {s.contact} — {s.address}
              </div>
              <button
                onClick={() => handleDelete(s._id)}
                className="text-red-600 text-sm hover:underline"
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SupplierList;

