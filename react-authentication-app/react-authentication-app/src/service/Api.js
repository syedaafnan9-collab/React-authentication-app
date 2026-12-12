
import axios from "axios";
import.meta.env.VITE_API_URL;

const API = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/`,
  headers: {
    "Content-Type": "application/json"
  }
});

// Register API
export const RegisterUser = async (formData) => {
  const response = await API.post("auth/register", formData);
  return response.data;
};

// Login API
export const LoginUser = async (formData) => {
  const response = await API.post("auth/login", formData);
  return response.data;
};

// Profile API
export const GetProfile = async () => {
  const token = sessionStorage.getItem("token");

  const response = await API.get("auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};

export default API;
