import axios from "axios";

const API = "http://localhost:8080/api/orders";

export const getOrders = (status) =>
  axios.get(status ? `${API}?trangthai=${status}` : API);

export const getOrderById = (id) => axios.get(`${API}/${id}`);

export const updateOrderStatus = (id, trangthai) =>
  axios.put(`${API}/${id}`, { trangthai });
