import React, { useState } from "react";
import { createBrand } from "../api/brandApi";
import toast from "react-hot-toast";

const BrandForm = ({ onCreated }) => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Tên hãng không được để trống");
      return;
    }

    try {
      await createBrand({ name });
      toast.success("Đã thêm hãng mới");
      setName("");
      if (onCreated) onCreated(); // reload danh sách nếu cần
    } catch (err) {
      toast.error("Lỗi khi thêm hãng");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex items-center gap-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên hãng"
        className="border px-3 py-2 rounded w-64"
      />
      <button type="submit" className="btn btn-primary">Thêm</button>
    </form>
  );
};

export default BrandForm;

