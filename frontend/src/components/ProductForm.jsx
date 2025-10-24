import { useState, useEffect } from "react";

const ProductForm = ({ onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    supplier: "",
    price: "",
    cost: "",
    quantity: "",
    purchasedQuantity: "",
    imageFile: null,
    category: "",
    brand: "",
    screen: "",
    chip: "",
    ram: "",
    camera: "",
    internalMemory: "",
    battery: "",
  });

  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || "",
        description: initialData.description || "",
        supplier: initialData.supplier || "",
        price: initialData.price || "",
        cost: initialData.cost || "",
        quantity: initialData.quantity || "",
        purchasedQuantity: initialData.purchasedQuantity || "",
        imageFile: null,
        category: initialData.category || "",
        brand: initialData.specs?.brand || "",
        screen: initialData.specs?.screen || "",
        chip: initialData.specs?.chip || "",
        ram: initialData.specs?.ram || "",
        camera: initialData.specs?.camera || "",
        internalMemory: initialData.specs?.internalMemory || "",
        battery: initialData.specs?.battery || "",
      });
      setImagePreview(null);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    if (type === "file") {
      const file = files ? files[0] : null;
      setFormData((prev) => ({ ...prev, [name]: file }));
      if (file) {
        setImagePreview(URL.createObjectURL(file));
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      if (key === "imageFile" && formData.imageFile) {
        data.append("image", formData.imageFile);
      } else {
        data.append(key, formData[key]);
      }
    });

    onSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white rounded-md shadow-md max-w-3xl mx-auto text-sm"
      style={{ fontSize: "0.85rem" }}
    >
      <h2 className="text-xl font-semibold mb-4 text-center">
        {initialData ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
      </h2>

      {/* Thông tin chung */}
      <fieldset className="mb-6 border border-gray-300 rounded-md p-3">
        <legend className="text-md font-semibold px-2">Thông tin chung</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          <div>
            <label className="block font-medium mb-1" htmlFor="name">
              Tên sản phẩm <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Nhập tên sản phẩm"
              value={formData.name}
              onChange={handleChange}
              required
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="category">
              Danh mục
            </label>
            <input
              type="text"
              name="category"
              id="category"
              placeholder="Nhập danh mục"
              value={formData.category}
              onChange={handleChange}
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-medium mb-1" htmlFor="description">
              Mô tả
            </label>
            <textarea
              name="description"
              id="description"
              placeholder="Mô tả sản phẩm"
              value={formData.description}
              onChange={handleChange}
              rows={2}
              className="textarea textarea-bordered w-full py-1 text-sm resize-none"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="supplier">
              Nhà cung cấp
            </label>
            <input
              type="text"
              name="supplier"
              id="supplier"
              placeholder="Nhập nhà cung cấp"
              value={formData.supplier}
              onChange={handleChange}
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="imageFile">
              Ảnh sản phẩm
            </label>
            <input
              type="file"
              name="imageFile"
              id="imageFile"
              accept="image/*"
              onChange={handleChange}
              className="file-input file-input-bordered w-full text-xs"
            />
            {imagePreview && (
              <img
                src={imagePreview}
                alt="preview"
                className="mt-2 w-24 h-24 object-cover rounded-md border"
              />
            )}
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="price">
              Giá bán (₫)
            </label>
            <input
              type="number"
              name="price"
              id="price"
              placeholder="Nhập giá bán"
              value={formData.price}
              onChange={handleChange}
              min="0"
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="cost">
              Giá vốn (₫)
            </label>
            <input
              type="number"
              name="cost"
              id="cost"
              placeholder="Nhập giá vốn"
              value={formData.cost}
              onChange={handleChange}
              min="0"
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="quantity">
              Tồn kho
            </label>
            <input
              type="number"
              name="quantity"
              id="quantity"
              placeholder="Nhập tồn kho"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>

          <div>
            <label className="block font-medium mb-1" htmlFor="purchasedQuantity">
              Số lượng đã mua
            </label>
            <input
              type="number"
              name="purchasedQuantity"
              id="purchasedQuantity"
              placeholder="Nhập số lượng đã mua"
              value={formData.purchasedQuantity}
              onChange={handleChange}
              min="0"
              className="input input-bordered w-full py-1 text-sm"
            />
          </div>
        </div>
      </fieldset>

      {/* Thông số kỹ thuật */}
      <fieldset className="mb-6 border border-gray-300 rounded-md p-3">
        <legend className="text-md font-semibold px-2">Thông số kỹ thuật</legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {[
            { label: "Thương hiệu", name: "brand" },
            { label: "Màn hình", name: "screen" },
            { label: "Chip", name: "chip" },
            { label: "RAM", name: "ram" },
            { label: "Camera", name: "camera" },
            { label: "Bộ nhớ trong", name: "internalMemory" },
            { label: "Pin", name: "battery" },
          ].map(({ label, name }) => (
            <div key={name}>
              <label className="block font-medium mb-1" htmlFor={name}>
                {label}
              </label>
              <input
                type="text"
                name={name}
                id={name}
                placeholder={`Nhập ${label.toLowerCase()}`}
                value={formData[name]}
                onChange={handleChange}
                className="input input-bordered w-full py-1 text-sm"
              />
            </div>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="btn btn-primary w-full py-2 text-sm font-semibold"
      >
        {initialData ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
      </button>
    </form>
  );
};

export default ProductForm;
