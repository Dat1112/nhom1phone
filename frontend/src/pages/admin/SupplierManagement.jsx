import React from "react";
import SupplierForm from "../../components/SupplierForm";
import SupplierList from "../../components/SupplierList";

const SupplierManagement = () => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Quản lý nhà cung cấp</h2>
      <SupplierForm onCreated={() => window.location.reload()} />
      <SupplierList />
    </div>
  );
};

export default SupplierManagement;

