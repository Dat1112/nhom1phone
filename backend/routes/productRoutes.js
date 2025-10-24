const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

// Thêm sản phẩm có ảnh
router.post("/", productController.uploadImage, productController.createProduct);

// Cập nhật sản phẩm có ảnh
router.put("/:id", productController.uploadImage, productController.updateProduct);

// Lấy danh sách & chi tiết
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);

// Xóa sản phẩm
router.delete("/:id", productController.deleteProduct);

module.exports = router;
