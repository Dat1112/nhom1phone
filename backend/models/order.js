import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    uid: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    trangthai: {
      type: String,
      default: "Chờ xác nhận",
    },
    hoten: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    diachi: {
      type: String,
      required: true,
    },
    sdt: {
      type: String,
      required: true,
    },
    ghichu: {
      type: String,
      default: "",
    },
    tongtien: {
      type: Number,
      required: true,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
      },
    ],
  },
  { timestamps: { createdAt: "ngaytao", updatedAt: "ngaysua" } }
);

export default mongoose.model("Order", orderSchema);
