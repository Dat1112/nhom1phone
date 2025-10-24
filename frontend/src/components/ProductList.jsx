import { useState } from "react";
import ProductItem from "./ProductItem";

const ITEMS_PER_PAGE = 5;

const ProductList = ({ products, onEdit, onDelete }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

  // Lấy dữ liệu cho trang hiện tại
  const paginatedProducts = products.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handlePrev = () => {
    setCurrentPage((p) => (p > 1 ? p - 1 : p));
  };

  const handleNext = () => {
    setCurrentPage((p) => (p < totalPages ? p + 1 : p));
  };

  return (
    <div className="overflow-x-auto">
      <table className="table w-full table-fixed">
        <thead className="bg-base-200 text-sm">
          <tr>
            <th className="w-[5%] text-center">#</th>
            <th className="w-[8%] text-center">Ảnh</th>
            <th className="w-[25%] text-left">Tên sản phẩm</th>
            <th className="w-[15%] text-left">Danh mục</th>
            <th className="w-[15%] text-left">Nhà cung cấp</th>
            <th className="w-[12%] text-right">Giá vốn</th>
            <th className="w-[12%] text-right">Giá bán</th>
            <th className="w-[8%] text-center">Tồn kho</th>
            <th className="w-[10%] text-center">Thao tác</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {paginatedProducts.map((product, index) => (
            <ProductItem
              key={product._id}
              index={(currentPage - 1) * ITEMS_PER_PAGE + index + 1} // số thứ tự
              product={product}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>

      {/* Pagination controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          className="btn btn-sm btn-outline"
          onClick={handlePrev}
          disabled={currentPage === 1}
        >
          &lt; Trước
        </button>

        <span>
          Trang {currentPage} / {totalPages}
        </span>

        <button
          className="btn btn-sm btn-outline"
          onClick={handleNext}
          disabled={currentPage === totalPages}
        >
          Sau &gt;
        </button>
      </div>
    </div>
  );
};

export default ProductList;
