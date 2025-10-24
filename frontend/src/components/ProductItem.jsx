const ProductItem = ({ index, product, onEdit, onDelete }) => {
  return (
    <tr className="hover">
      {/* Số thứ tự */}
      <td className="text-center">{index}</td>

      {/* Ảnh */}
      <td className="text-center">
        {product.image ? (
          <img
            src={`http://localhost:8080/uploads/${product.image}`}
            alt={product.name}
            className="w-12 h-12 object-cover rounded border mx-auto"
          />
        ) : (
          <div className="w-12 h-12 bg-gray-200 rounded mx-auto flex items-center justify-center text-gray-400 text-xs">
            No Image
          </div>
        )}
      </td>

      {/* Tên sản phẩm */}
      <td className="text-left">{product.name}</td>

      {/* Danh mục */}
      <td className="text-left">{product.category || "Chưa có"}</td>

      {/* Nhà cung cấp */}
      <td>{product.supplier || "Không rõ"}</td>

      {/* Giá vốn */}
      <td className="text-right">
        {product.cost !== undefined
          ? product.cost.toLocaleString() + "₫"
          : "-"}
      </td>

      {/* Giá bán */}
      <td className="text-right">
        {product.price !== undefined
          ? product.price.toLocaleString() + "₫"
          : "-"}
      </td>

      {/* Tồn kho */}
      <td className="text-center">{product.quantity}</td>

      {/* Thao tác */}
      <td className="text-center">
        <div className="flex justify-center gap-2">
          <button
            onClick={() => onEdit(product)}
            className="btn btn-sm btn-warning"
          >
            Sửa
          </button>
          <button
            onClick={() => onDelete(product._id)}
            className="btn btn-sm btn-error"
          >
            Xóa
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProductItem;
