import axios from "axios";
const API_URL = "http://localhost:8080/api/staff";

export const getAllStaff = () => axios.get(API_URL);
export const createStaff = (data) => axios.post(API_URL, data);
export const updateStaff = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteStaff = (id) => axios.delete(`${API_URL}/${id}`);
