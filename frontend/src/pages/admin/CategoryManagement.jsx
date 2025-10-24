import React from "react";
import CategoryForm from "../../components/CategoryForm";
import CategoryList from "../../components/CategoryList";

const CategoryManagement = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quản lý danh mục</h2>
      <CategoryForm onCreated={() => window.location.reload()} />
      <CategoryList />
    </div>
  );
};

export default CategoryManagement;

