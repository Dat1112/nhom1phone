const { User } = require("../models/user");
const bcrypt = require("bcrypt");

// ✅ Lấy danh sách nhân viên
const getAllStaff = async (req, res) => {
  try {
    const staffList = await User.find({ level: "staff" }).select("-password");
    res.status(200).json(staffList);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Thêm nhân viên mới
const createStaff = async (req, res) => {
  try {
    const { firstName, lastName, email, password, phone, address } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(409).json({ message: "Email already exists" });

    const salt = await bcrypt.genSalt(Number(process.env.SALT));
    const hashPassword = await bcrypt.hash(password, salt);

    const staff = new User({
      firstName,
      lastName,
      email,
      password: hashPassword,
      phone,
      address,
      level: "staff",
    });

    await staff.save();
    res.status(201).json({ message: "Staff created successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Cập nhật thông tin nhân viên
const updateStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, phone, address, level } = req.body;

    const updatedStaff = await User.findByIdAndUpdate(
      id,
      { firstName, lastName, email, phone, address, level },
      { new: true }
    ).select("-password");

    if (!updatedStaff)
      return res.status(404).json({ message: "Staff not found" });

    res.status(200).json(updatedStaff);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Xóa nhân viên
const deleteStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted)
      return res.status(404).json({ message: "Staff not found" });

    res.status(200).json({ message: "Staff deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllStaff, createStaff, updateStaff, deleteStaff };
