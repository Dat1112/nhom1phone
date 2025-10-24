const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },                 // Tên sản phẩm
  description: { type: String },                          // Mô tả sản phẩm
  supplier: { type: String },                             // Nhà cung cấp
  price: { type: Number, required: true },                // Giá bán
  cost: { type: Number },                                 // Giá vốn
  quantity: { type: Number, default: 0 },                // Số lượng hiện có
  purchasedQuantity: { type: Number, default: 0 },       // Số lượng đã mua
  image: { type: String },                                // URL hoặc tên file ảnh
  category: { type: String },                             // Danh mục sản phẩm

  // Các thông số kỹ thuật
  specs: {
    brand: { type: String },                               // Hãng
    screen: { type: String },                              // Màn hình
    chip: { type: String },                                // Chip
    ram: { type: String },                                 // Ram
    camera: { type: String },                              // Camera
    internalMemory: { type: String },                      // Bộ nhớ trong
    battery: { type: String }                               // Pin
  }
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
