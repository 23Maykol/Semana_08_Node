import { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:8080/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    // ── accessToken se guarda SOLO EN MEMORIA (state) ────────────────────────
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem("user");
        return saved ? JSON.parse(saved) : null;
    });

    // ── REGISTRO ──────────────────────────────────────────────────────────────
    const signup = async (username, email, password, roles) => {
        const res = await axios.post(`${API}/auth/signup`, { username, email, password, roles });
        return res.data;
    };

    // ── INICIO DE SESIÓN ──────────────────────────────────────────────────────
    const signin = async (username, password) => {
        const res = await axios.post(`${API}/auth/signin`, { username, password });
        const data = res.data;

        setAccessToken(data.accessToken);                     // en memoria
        localStorage.setItem("refreshToken", data.refreshToken); // en localStorage
        const userData = { id: data.id, username: data.username, email: data.email, roles: data.roles };
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);

        return data;
    };

    // ── RENOVAR ACCESS TOKEN ──────────────────────────────────────────────────
    // Llama al backend con el refreshToken guardado en localStorage
    const refresh = useCallback(async () => {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("Sin refresh token");

        const res = await axios.post(`${API}/auth/refreshtoken`, { refreshToken });
        setAccessToken(res.data.accessToken);
        return res.data.accessToken;
    }, []);

    // ── CERRAR SESIÓN ─────────────────────────────────────────────────────────
    const signout = async () => {
        const refreshToken = localStorage.getItem("refreshToken");
        if (refreshToken) {
            try {
                await axios.post(`${API}/auth/signout`, { refreshToken });
            } catch (_) { }
        }
        setAccessToken(null);
        setUser(null);
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
    };

    const isAuthenticated = !!user;

    const hasRole = (role) => user?.roles?.includes(`ROLE_${role.toUpperCase()}`);

    return (
        <AuthContext.Provider value={{ user, accessToken, isAuthenticated, hasRole, signup, signin, signout, refresh, setAccessToken }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);