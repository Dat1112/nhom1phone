import React, { useState } from "react";
import { createCategory } from "../api/categoryApi";
import toast from "react-hot-toast";

const CategoryForm = ({ onCreated }) => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createCategory({ name });
      toast.success("Đã thêm danh mục");
      setName("");
      onCreated(); // reload danh sách
    } catch (err) {
      toast.error("Lỗi khi thêm danh mục");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên danh mục"
        className="border px-3 py-2 mr-2"
      />
      <button type="submit" className="btn btn-primary">Thêm</button>
    </form>
  );
};

export default CategoryForm;


