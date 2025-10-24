import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../../components/ProductCard";

const categories = [
  "Tất cả",
  "Điện thoại",
  "Phụ kiện",
  "Laptop",
  "Tablet",
  "Smartwatch",
];

const UserHome = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Lỗi khi lấy sản phẩm:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Lọc sản phẩm theo category nếu ko phải "Tất cả"
  const filteredProducts =
    selectedCategory === "Tất cả"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner text-primary"></span>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 flex gap-6">
      {/* Main content */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          🏠 Danh sách sản phẩm
        </h2>

        {filteredProducts.length === 0 ? (
          <div className="text-gray-500">Chưa có sản phẩm nào.</div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </div>

      {/* Sidebar */}
      <aside className="w-60 bg-white border border-gray-200 rounded-lg p-4 shadow-sm sticky top-6 h-fit">
        <h3 className="text-lg font-semibold mb-4">Danh mục</h3>
        <ul>
          {categories.map((cat) => (
            <li
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer py-2 px-3 rounded-md mb-1 ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "hover:bg-blue-100"
              }`}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};

export default UserHome;
