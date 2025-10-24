import React, { useState } from "react";
import { createSupplier } from "../api/supplierApi";
import toast from "react-hot-toast";

const SupplierForm = ({ onCreated }) => {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createSupplier({ name, contact, address });
      toast.success("Đã thêm nhà cung cấp");
      setName("");
      setContact("");
      setAddress("");
      if (onCreated) onCreated();
    } catch (err) {
      toast.error("Lỗi khi thêm nhà cung cấp");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 mb-4">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Tên nhà cung cấp"
        className="border px-3 py-2 w-full"
      />
      <input
        type="text"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        placeholder="Số điện thoại / Email"
        className="border px-3 py-2 w-full"
      />
      <input
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        placeholder="Địa chỉ"
        className="border px-3 py-2 w-full"
      />
      <button type="submit" className="btn btn-primary">Thêm</button>
    </form>
  );
};

export default SupplierForm;

