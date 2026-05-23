import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useApi } from "../hooks/useApi";

// ── PANEL DE RECURSO PROTEGIDO ────────────────────────────────────────────────
const ResourcePanel = ({ label, tag, endpoint, icon, description }) => {
    const { call } = useApi();
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTest = async () => {
        setLoading(true);
        try {
            const res = await call("GET", endpoint);
            setResponse(res.data.message);
        } catch (err) {
            setResponse(err.response?.data?.message || "Error de acceso.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="panel">
            <p className="panel-tag">{tag}</p>
            <p className="panel-title">{label}</p>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.75rem", fontFamily: "var(--font-mono)" }}>
                {description}
            </p>
            <button className="panel-btn" onClick={handleTest} disabled={loading}>
                {loading ? "..." : `GET ${endpoint}`}
            </button>
            {response && <p className="panel-response">✓ {response}</p>}
            <div className="panel-accent">{icon}</div>
        </div>
    );
};

// ── DASHBOARD PRINCIPAL ───────────────────────────────────────────────────────
export default function Home() {
    const { user, hasRole, accessToken } = useAuth();

    const getRoleClass = (roleStr) => {
        if (roleStr.includes("ADMIN")) return "admin";
        if (roleStr.includes("MODERATOR")) return "moderator";
        return "user";
    };

    const tokenPreview = accessToken
        ? accessToken.slice(0, 20) + "..." + accessToken.slice(-10)
        : "No hay token en memoria";

    return (
        <div className="page">
            <div className="dashboard">
                <div className="dash-header">
                    <h1 className="dash-greeting">Hola, {user?.username} 👋</h1>
                    <div className="role-tags">
                        {user?.roles?.map((r) => (
                            <span key={r} className={`role-tag ${getRoleClass(r)}`}>
                                {r.replace("ROLE_", "")}
                            </span>
                        ))}
                    </div>
                </div>

                {/* ── ESTADO DEL TOKEN ── */}
                <div className="token-status">
                    <div className="token-row">
                        <span className={`token-dot${accessToken ? "" : " expired"}`} />
                        <span>accessToken (memoria):{" "}
                            <span style={{ color: accessToken ? "var(--success)" : "var(--danger)" }}>
                                {tokenPreview}
                            </span>
                        </span>
                    </div>
                    <div className="token-row" style={{ marginTop: "0.4rem" }}>
                        <span className="token-dot" />
                        <span>refreshToken (localStorage):{" "}
                            <span style={{ color: "var(--accent2)" }}>
                                {localStorage.getItem("refreshToken")?.slice(0, 8) + "..." || "ninguno"}
                            </span>
                        </span>
                    </div>
                </div>

                {/* ── PANELES DE RECURSOS ── */}
                <div className="panels-grid">
                    <ResourcePanel
                        label="Recurso Público"
                        tag="acceso libre"
                        endpoint="/test/all"
                        icon="🌐"
                        description="Cualquier persona puede acceder a este recurso, sin autenticación."
                    />

                    <ResourcePanel
                        label="Recurso de Usuario"
                        tag="requiere autenticación"
                        endpoint="/test/user"
                        icon="👤"
                        description="Solo usuarios autenticados con un accessToken válido pueden acceder."
                    />

                    {(hasRole("moderator") || hasRole("admin")) && (
                        <ResourcePanel
                            label="Panel de Moderador"
                            tag="rol: moderador"
                            endpoint="/test/mod"
                            icon="🛡️"
                            description="Solo accesible por usuarios con rol de moderador o administrador."
                        />
                    )}

                    {hasRole("admin") && (
                        <ResourcePanel
                            label="Panel de Administrador"
                            tag="rol: admin"
                            endpoint="/test/admin"
                            icon="⚡"
                            description="Acceso exclusivo para administradores del sistema."
                        />
                    )}
                </div>

                {/* ── NOTA SOBRE REFRESH TOKEN ── */}
                <div className="alert alert-info" style={{ marginTop: "1.5rem" }}>
                    💡 El accessToken dura <strong>15 minutos</strong>. Cuando expira, el sistema lo renueva automáticamente usando el refreshToken guardado en localStorage. Si el refreshToken también expira, se cierra la sesión.
                </div>
            </div>
        </div>
    );
}