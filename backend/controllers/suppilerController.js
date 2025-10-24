import Supplier from "../models/supplier.js";

// Tạo nhà cung cấp mới
export const createSupplier = async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.status(201).json(supplier);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi tạo nhà cung cấp", error });
  }
};

// Lấy danh sách nhà cung cấp
export const getAllSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách", error });
  }
};

// Cập nhật nhà cung cấp
export const updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!supplier) return res.status(404).json({ message: "Không tìm thấy nhà cung cấp" });
    res.status(200).json(supplier);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi cập nhật", error });
  }
};

// Xóa nhà cung cấp
export const deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).json({ message: "Không tìm thấy nhà cung cấp" });
    res.status(200).json({ message: "Đã xóa nhà cung cấp" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi xóa", error });
  }
};
