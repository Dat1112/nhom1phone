import Order from "../models/order.js";

export const createOrder = async (req, res) => {
  try {
    const { uid, hoten, email, diachi, sdt, ghichu, tongtien, items } = req.body;

    if (!uid || !hoten || !email || !diachi || !sdt || !tongtien || !items) {
      return res.status(400).json({ message: "Thiếu dữ liệu đơn hàng!" });
    }

    const order = new Order({
      uid,
      hoten,
      email,
      diachi,
      sdt,
      ghichu,
      tongtien,
      items,
    });

    const savedOrder = await order.save();
    res.status(201).json({
      message: "Tạo đơn hàng thành công!",
      order: savedOrder,
    });
  } catch (error) {
    console.error("Lỗi khi tạo đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server khi tạo đơn hàng" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("uid", "ten email").populate("items.productId", "name price image");
    res.json(orders);
  } catch (error) {
    console.error("Lỗi khi lấy danh sách đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("uid", "ten email")
      .populate("items.productId", "name price image");

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

    res.json(order);
  } catch (error) {
    console.error("Lỗi khi lấy đơn hàng:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { trangthai } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { trangthai },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: "Không tìm thấy đơn hàng" });

    res.json({ message: "Cập nhật trạng thái thành công", order });
  } catch (error) {
    console.error("Lỗi khi cập nhật trạng thái:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};
