import { jwtDecode } from "jwt-decode";


export const getUserLevel = () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) return "user";
    const decoded = jwtDecode(token);
    return decoded.level || "user";
  } catch (err) {
    console.error("JWT decode failed:", err);
    return "user";
  }
};
