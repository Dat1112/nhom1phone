import express from "express";
import {
  createImport,
  getAllImports,
  getImportById,
  deleteImport,
} from "../controllers/importController.js";

const router = express.Router();

// Tạo phiếu nhập hàng mới
router.post("/", createImport);

// Lấy danh sách tất cả phiếu nhập
router.get("/", getAllImports);

// Lấy chi tiết một phiếu nhập
router.get("/:id", getImportById);

// Xóa phiếu nhập
router.delete("/:id", deleteImport);

export default router;

