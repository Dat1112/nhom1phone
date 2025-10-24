import Import from "../models/import.js";
import Product from "../models/product.js";

// Tạo phiếu nhập hàng mới
export const createImport = async (req, res) => {
  try {
    const { supplier, products, note } = req.body;

    // Tạo phiếu nhập
    const newImport = new Import({ supplier, products, note });
    await newImport.save();

    // Cập nhật tồn kho cho từng sản phẩm
    for (const item of products) {
      const product = await Product.findById(item.product);
      if (product) {
        product.quantity += item.quantity;
        await product.save();
      }
    }

    res.status(201).json({ message: "Nhập hàng thành công", import: newImport });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi nhập hàng", error });
  }
};

// Lấy danh sách tất cả phiếu nhập
export const getAllImports = async (req, res) => {
  try {
    const imports = await Import.find()
      .populate("supplier", "name")
      .populate("products.product", "name");
    res.status(200).json(imports);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy danh sách nhập hàng", error });
  }
};

// Lấy chi tiết một phiếu nhập
export const getImportById = async (req, res) => {
  try {
    const importRecord = await Import.findById(req.params.id)
      .populate("supplier", "name contact address")
      .populate("products.product", "name price");

    if (!importRecord) return res.status(404).json({ message: "Không tìm thấy phiếu nhập" });

    res.status(200).json(importRecord);
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi lấy chi tiết phiếu nhập", error });
  }
};

// Xóa phiếu nhập (tùy chọn)
export const deleteImport = async (req, res) => {
  try {
    const deleted = await Import.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Không tìm thấy phiếu nhập" });

    res.status(200).json({ message: "Đã xóa phiếu nhập" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi xóa phiếu nhập", error });
  }
};

