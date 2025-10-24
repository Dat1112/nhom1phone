import React from "react";
import ImportForm from "../../components/ImportForm";
import ImportList from "../../components/ImportList";

const ImportManagement = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Quản lý nhập hàng</h2>

      {/* Form nhập hàng */}
      <div className="mb-8">
        <ImportForm />
      </div>

      {/* Danh sách phiếu nhập */}
      <ImportList />
    </div>
  );
};

export default ImportManagement;
