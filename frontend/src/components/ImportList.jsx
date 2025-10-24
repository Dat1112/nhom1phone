import React, { useEffect, useState } from "react";
import { getImports, deleteImport } from "../api/importApi";
import toast from "react-hot-toast";

const ImportList = () => {
  const [imports, setImports] = useState([]);

  const fetchImports = async () => {
    try {
      const res = await getImports();
      setImports(res.data);
    } catch (err) {
      toast.error("Lỗi khi tải danh sách nhập hàng");
    }
  };

  useEffect(() => {
    fetchImports();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa phiếu nhập này?")) return;
    try {
      await deleteImport(id);
      toast.success("Đã xóa phiếu nhập");
      fetchImports();
    } catch (err) {
      toast.error("Lỗi khi xóa phiếu nhập");
    }
  };

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-4">Danh sách phiếu nhập</h2>
      {imports.length === 0 ? (
        <p className="text-gray-500">Chưa có phiếu nhập nào.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2">Nhà cung cấp</th>
              <th className="p-2">Ngày nhập</th>
              <th className="p-2">Số sản phẩm</th>
              <th className="p-2">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {imports.map((imp) => (
              <tr key={imp._id} className="border-t">
                <td className="p-2">{imp.supplier?.name || "Không rõ"}</td>
                <td className="p-2">{new Date(imp.importDate).toLocaleDateString()}</td>
                <td className="p-2">{imp.products.length}</td>
                <td className="p-2">
                  <button
                    onClick={() => handleDelete(imp._id)}
                    className="text-red-600 hover:underline"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ImportList;

