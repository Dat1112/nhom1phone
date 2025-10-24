import React, { useEffect, useState } from "react";
import { getBrands, deleteBrand } from "../api/brandApi";
import toast from "react-hot-toast";

const BrandList = () => {
  const [brands, setBrands] = useState([]);

  const fetchBrands = async () => {
    try {
      const res = await getBrands();
      setBrands(res.data);
    } catch (err) {
      toast.error("Lỗi khi tải danh sách hãng");
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa hãng này?")) return;
    try {
      await deleteBrand(id);
      toast.success("Đã xóa hãng");
      fetchBrands();
    } catch (err) {
      toast.error("Lỗi khi xóa hãng");
    }
  };

  return (
    <div>
      <h3 className="font-semibold mb-2">Danh sách hãng</h3>
      {brands.length === 0 ? (
        <p className="text-gray-500">Chưa có hãng nào.</p>
      ) : (
        <ul className="list-disc pl-5">
          {brands.map((brand) => (
            <li key={brand._id} className="flex justify-between items-center mb-2">
              <span>{brand.name}</span>
              <button
                onClick={() => handleDelete(brand._id)}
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

export default BrandList;

