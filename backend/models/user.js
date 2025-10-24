const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const Joi = require("joi");
const passwordComplexity = require("joi-password-complexity");

// 🧩 Schema người dùng
const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },            // Họ
    lastName: { type: String, required: true },             // Tên
    email: { type: String, required: true, unique: true },  // Email
    password: { type: String, required: true },             // Mật khẩu
    phone: { type: String },                                // Số điện thoại
    address: { type: String },                              // Địa chỉ
    level: { 
      type: String, 
      enum: ["user", "staff", "admin"],                     // 👈 chỉ chấp nhận 3 loại
      default: "user"                                       // 👈 mặc định là user
    },
  },
  { timestamps: true } // tự động thêm createdAt, updatedAt
);

// 🪪 Sinh token JWT
userSchema.methods.generateAuthToken = function () {
  try {
    const token = jwt.sign(
      { _id: this._id, level: this.level, email: this.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    return token;
  } catch (err) {
    console.error("Error generating token:", err);
    return null;
  }
};

// 🧠 Model
const User = mongoose.model("user", userSchema);

// ✅ Validate đầu vào
const validate = (data) => {
  const schema = Joi.object({
    firstName: Joi.string().required().label("First Name"),
    lastName: Joi.string().required().label("Last Name"),
    email: Joi.string().email().required().label("Email"),
    password: passwordComplexity().required().label("Password"),
    phone: Joi.string().pattern(/^[0-9]{9,11}$/).optional().label("Phone"),
    address: Joi.string().optional().label("Address"),
    level: Joi.string().valid("user", "staff", "admin").optional().label("Level"), // 👈 thêm staff
  });
  return schema.validate(data);
};

module.exports = { User, validate };
