import React, { useEffect, useState } from "react";
import { createImport } from "../api/importApi";
import { getProducts } from "../api/productApi";
import { getSuppliers } from "../api/supplierApi"; // bạn cần tạo file này
import toast from "react-hot-toast";

const ImportForm = () => {
  const [products, setProducts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [importItems, setImportItems] = useState([]);

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data));
    getSuppliers().then((res) => setSuppliers(res.data));
  }, []);

  const handleAddItem = (productId) => {
    const exists = importItems.find((item) => item.product === productId);
    if (!exists) {
      setImportItems([...importItems, { product: productId, quantity: 1, importPrice: 0 }]);
    }
  };

  const handleChange = (index, field, value) => {
    const updated = [...importItems];
    updated[index][field] = field === "quantity" || field === "importPrice" ? Number(value) : value;
    setImportItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSupplier || importItems.length === 0) {
      toast.error("Vui lòng chọn nhà cung cấp và sản phẩm");
      return;
    }

    try {
      await createImport({ supplier: selectedSupplier, products: importItems });
      toast.success("Nhập hàng thành công");
      setImportItems([]);
    } catch (err) {
      toast.error("Lỗi khi nhập hàng");
    }
  };

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Nhập hàng</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Chọn nhà cung cấp:</label>
          <select
            value={selectedSupplier}
            onChange={(e) => setSelectedSupplier(e.target.value)}
            className="border rounded px-3 py-2 w-full"
          >
            <option value="">-- Chọn --</option>
            {suppliers.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-medium mb-1">Chọn sản phẩm để nhập:</label>
          <div className="grid grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p._id} className="border p-2 rounded shadow-sm">
                <p className="font-semibold">{p.name}</p>
                <button
                  type="button"
                  onClick={() => handleAddItem(p._id)}
                  className="mt-2 text-sm text-blue-600 underline"
                >
                  + Thêm vào phiếu nhập
                </button>
              </div>
            ))}
          </div>
        </div>

        {importItems.length > 0 && (
          <div>
            <h3 className="font-semibold mb-2">Danh sách nhập:</h3>
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-100">
                  <th>Sản phẩm</th>
                  <th>Số lượng</th>
                  <th>Giá nhập</th>
                </tr>
              </thead>
              <tbody>
                {importItems.map((item, index) => {
                  const product = products.find((p) => p._id === item.product);
                  return (
                    <tr key={item.product}>
                      <td>{product?.name}</td>
                      <td>
                        <input
                          type="number"
                          value={item.quantity}
                          min={1}
                          onChange={(e) => handleChange(index, "quantity", e.target.value)}
                          className="border px-2 py-1 w-20"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          value={item.importPrice}
                          min={0}
                          onChange={(e) => handleChange(index, "importPrice", e.target.value)}
                          className="border px-2 py-1 w-24"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <button type="submit" className="btn btn-primary mt-4">
          ✅ Xác nhận nhập hàng
        </button>
      </form>
    </div>
  );
};

export default ImportForm;
