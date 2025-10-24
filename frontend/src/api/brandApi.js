import axios from "axios";
const API = "http://localhost:8080/api/brands";

export const getBrands = () => axios.get(API);
export const createBrand = (data) => axios.post(API, data);
export const updateBrand = (id, data) => axios.put(`${API}/${id}`, data);
export const deleteBrand = (id) => axios.delete(`${API}/${id}`);
