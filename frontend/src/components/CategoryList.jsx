import React, { useEffect, useState } from "react";
import { getCategories, deleteCategory } from "../api/categoryApi";
import toast from "react-hot-toast";

const CategoryList = () => {
  const [categories, setCategories] = useState([]);

  const fetchData = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Xóa danh mục này?")) {
      await deleteCategory(id);
      toast.success("Đã xóa");
      fetchData();
    }
  };

  return (
    <ul className="list-disc pl-5">
      {categories.map((cat) => (
        <li key={cat._id} className="flex justify-between items-center mb-2">
          <span>{cat.name}</span>
          <button onClick={() => handleDelete(cat._id)} className="text-red-600 text-sm">Xóa</button>
        </li>
      ))}
    </ul>
  );
};

export default CategoryList;

