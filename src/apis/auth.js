import api from "./api";

// Signup API call
export const signup = async (userData) => {
  try {
    const response = await api.post("/auth/signup", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || "Signup failed";
  }
};

// Login API call
export const login = async (userData) => {
  try {
    const response = await api.post("/auth/login", userData);
    const { token } = response.data;
    if (token) {
      localStorage.setItem("token", token); // Store token in localStorage
    }
    return response.data;
  } catch (error) {
    throw error.response?.data || "Login failed";
  }
};

// Logout Function
export const logout = () => {
  localStorage.removeItem("token"); // Remove token from storage
  window.location.href = "/login"; // Redirect to login page
};
