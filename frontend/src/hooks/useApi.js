import { useCallback, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API = "http://localhost:8080/api";

// ── HOOK: useApi ──────────────────────────────────────────────────────────────
// Maneja automáticamente la renovación del accessToken cuando expira (error 401).
// Si el accessToken expira, llama al endpoint /refreshtoken y reintenta la petición.
export const useApi = () => {
    const { accessToken, refresh, signout } = useAuth();
    const accessTokenRef = useRef(accessToken);
    accessTokenRef.current = accessToken;

    const call = useCallback(async (method, url, data = null) => {
        const makeRequest = (token) => {
            const config = {
                method,
                url: `${API}${url}`,
                headers: token ? { Authorization: `Bearer ${token}` } : {},
                ...(data ? { data } : {}),
            };
            return axios(config);
        };

        try {
            return await makeRequest(accessTokenRef.current);
        } catch (err) {
            // Si el token expiró (401), intentamos renovarlo
            if (err.response?.status === 401) {
                try {
                    const newToken = await refresh();
                    return await makeRequest(newToken);
                } catch (refreshErr) {
                    // Si el refresh también falla, cerramos sesión
                    await signout();
                    throw refreshErr;
                }
            }
            throw err;
        }
    }, [refresh, signout]);

    return { call };
};
