const Brand = require("../models/brand");

// Tạo hãng mới
exports.createBrand = async (req, res) => {
  try {
    const { name } = req.body;
    const existing = await Brand.findOne({ name });
    if (existing) return res.status(400).json({ message: "Brand already exists" });

    const brand = new Brand({ name });
    await brand.save();
    res.status(201).json(brand);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Lấy danh sách tất cả hãng
exports.getAllBrands = async (req, res) => {
  try {
    const brands = await Brand.find();
    res.status(200).json(brands);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Cập nhật hãng theo ID
exports.updateBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const brand = await Brand.findByIdAndUpdate(id, { name }, { new: true });
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    res.status(200).json(brand);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// Xóa hãng theo ID
exports.deleteBrand = async (req, res) => {
  try {
    const { id } = req.params;
    const brand = await Brand.findByIdAndDelete(id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    res.status(200).json({ message: "Brand deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
