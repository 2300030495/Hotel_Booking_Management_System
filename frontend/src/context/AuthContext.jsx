
import {
    createContext,
    useContext,
    useState,
} from "react";

import authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            return null;
        }

        return {
            userId: localStorage.getItem("userId"),
            fullName: localStorage.getItem("fullName"),
            email: localStorage.getItem("email"),
            role: localStorage.getItem("role"),
        };
    });

    const login = async (credentials) => {
        const data = await authService.login(credentials);

        const loggedInUser = {
            userId: data.userId,
            fullName: data.fullName,
            email: data.email,
            role: data.role,
        };

        setUser(loggedInUser);

        return loggedInUser;
    };

    const register = async (userData) => {
        return await authService.register(userData);
    };

    const logout = () => {
        authService.logout();
        setUser(null);
    };

    const isAuthenticated = Boolean(user);

    const isAdmin = user?.role === "ADMIN";

    const isCustomer = user?.role === "CUSTOMER";

    const value = {
        user,
        login,
        register,
        logout,
        isAuthenticated,
        isAdmin,
        isCustomer,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};
