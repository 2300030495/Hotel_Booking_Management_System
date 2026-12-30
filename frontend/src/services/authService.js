
import api from "./api";

const authService = {
    // Customer registration
    register: async (userData) => {
        const response = await api.post("/api/auth/register", userData);
        return response.data;
    },

    // Customer/Admin login
    login: async (credentials) => {
        const response = await api.post("/api/auth/login", credentials);

        const { token, userId, fullName, email, role } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("userId", userId);
        localStorage.setItem("fullName", fullName);
        localStorage.setItem("email", email);
        localStorage.setItem("role", role);

        return response.data;
    },

    // Retrieve logged-in user's profile
    getProfile: async () => {
        const response = await api.get("/api/auth/profile");
        return response.data;
    },

    // Logout
    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");
        localStorage.removeItem("role");
    },

    // Check authentication
    isAuthenticated: () => {
        return Boolean(localStorage.getItem("token"));
    },

    // Get current user role
    getRole: () => {
        return localStorage.getItem("role");
    },
};

export default authService;
