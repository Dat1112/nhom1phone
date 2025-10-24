const express = require("express");
const router = express.Router();
const {
  getAllStaff,
  createStaff,
  updateStaff,
  deleteStaff,
} = require("../controllers/staffController");

// Các route CRUD
router.get("/", getAllStaff);
router.post("/", createStaff);
router.put("/:id", updateStaff);
router.delete("/:id", deleteStaff);

module.exports = router;
