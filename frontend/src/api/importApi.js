import axios from "axios";

const API = "http://localhost:8080/api/imports";

export const getImports = () => axios.get(API);

export const getImportById = (id) => axios.get(`${API}/${id}`);

export const createImport = (data) => axios.post(API, data);

export const deleteImport = (id) => axios.delete(`${API}/${id}`);
