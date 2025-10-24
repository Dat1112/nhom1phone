import React from "react";
import BrandForm from "../../components/BrandForm";
import BrandList from "../../components/BrandList";

const BrandManagement = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quản lý hãng</h2>
      <BrandForm onCreated={() => window.location.reload()} />
      <BrandList />
    </div>
  );
};

export default BrandManagement;

