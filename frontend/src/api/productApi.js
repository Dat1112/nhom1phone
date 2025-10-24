import axios from "axios";

const API_URL = "http://localhost:8080/api/products";

// Lấy danh sách sản phẩm
export const getProducts = () => axios.get(API_URL);
export const getProductById = (id) => axios.get(`${API_URL}/${id}`);

// Thêm sản phẩm mới (có ảnh)
export const createProduct = (data) => {
  return axios.post(API_URL, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Cập nhật sản phẩm (có ảnh)
export const updateProduct = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Xóa sản phẩm
export const deleteProduct = (id) => axios.delete(`${API_URL}/${id}`);
