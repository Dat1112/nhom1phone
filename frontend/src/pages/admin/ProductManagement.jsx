import { useState, useEffect } from "react";
import ProductList from "../../components/ProductList";
import ProductForm from "../../components/ProductForm"; // import form
import { getProducts, deleteProduct, createProduct, updateProduct } from "../../api/productApi"; // giả sử có api add/update

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [productToDelete, setProductToDelete] = useState(null);
  
  // State để show form thêm/sửa
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null); // null nghĩa là thêm mới

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (err) {
      console.error("Lỗi khi fetch sản phẩm:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearchChange = (e) => setSearchTerm(e.target.value);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const confirmDelete = (product) => {
    setProductToDelete(product);
    document.getElementById("delete_modal").showModal();
  };

  const handleDeleteConfirmed = async () => {
    try {
      await deleteProduct(productToDelete._id);
      await fetchProducts();
      setProductToDelete(null);
    } catch (err) {
      console.error("Xóa thất bại:", err);
      alert("Xóa thất bại, kiểm tra console.");
    }
  };

  // Khi bấm "Thêm sản phẩm"
  const handleAddClick = () => {
    setEditingProduct(null); // reset dữ liệu
    setShowForm(true);
  };

  // Khi bấm nút Sửa trên từng dòng
  const handleEditClick = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Xử lý submit form thêm hoặc sửa
  const handleFormSubmit = async (formData) => {
    try {
      if (editingProduct) {
        // Sửa sản phẩm
        await updateProduct(editingProduct._id, formData);
      } else {
        // Thêm mới sản phẩm
        await createProduct(formData);
      }
      setShowForm(false);
      await fetchProducts();
    } catch (err) {
      console.error("Lỗi khi thêm/sửa sản phẩm:", err);
      alert("Lỗi khi lưu sản phẩm, xem console.");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">📦 Quản lý sản phẩm</h1>
        <button className="btn btn-primary" onClick={handleAddClick}>
          + Thêm sản phẩm
        </button>
      </div>

      <input
        type="text"
        placeholder="🔍 Tìm sản phẩm theo tên..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="input input-bordered w-full mb-4"
      />

      {/* Nếu showForm true thì hiện form, nếu không thì hiện list */}
      {showForm ? (
        <div className="mb-6">
          <button
            className="btn btn-secondary mb-2"
            onClick={() => setShowForm(false)}
          >
            ← Quay lại
          </button>
          <ProductForm onSubmit={handleFormSubmit} initialData={editingProduct} />
        </div>
      ) : (
        <ProductList
          products={filteredProducts}
          onEdit={handleEditClick} // truyền hàm sửa
          onDelete={confirmDelete}
        />
      )}

      {/* Modal xác nhận xóa */}
      <dialog id="delete_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg text-red-600">Xác nhận xóa</h3>
          <p className="py-4">
            Bạn có chắc muốn xóa sản phẩm{" "}
            <strong>{productToDelete?.name}</strong> không?
          </p>
          <div className="modal-action">
            <form method="dialog" className="space-x-2">
              <button className="btn">Hủy</button>
              <button className="btn btn-error" onClick={handleDeleteConfirmed}>
                Xóa
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ProductManagement;
