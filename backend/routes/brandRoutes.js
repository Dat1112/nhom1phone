const express = require("express");
const router = express.Router();
const {
  createBrand,
  getAllBrands,
  updateBrand,
  deleteBrand,
} = require("../controllers/brandController");

router.post("/", createBrand);
router.get("/", getAllBrands);
router.put("/:id", updateBrand);
router.delete("/:id", deleteBrand);

module.exports = router;

