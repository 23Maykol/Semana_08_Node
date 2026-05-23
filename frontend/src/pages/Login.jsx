import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ── VALIDACIÓN FRONTEND ───────────────────────────────────────────────────────
const validate = (fields) => {
    const errors = {};
    if (!fields.username.trim()) errors.username = "El usuario es requerido.";
    if (fields.username.trim().length < 3) errors.username = "Mínimo 3 caracteres.";
    if (!fields.password) errors.password = "La contraseña es requerida.";
    if (fields.password.length < 6) errors.password = "Mínimo 6 caracteres.";
    return errors;
};

export default function Login() {
    const { signin } = useAuth();
    const navigate = useNavigate();

    const [fields, setFields] = useState({ username: "", password: "" });
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFields({ ...fields, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const handleSubmit = async () => {
        const validationErrors = validate(fields);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setServerError("");
        try {
            await signin(fields.username, fields.password);
            navigate("/user");
        } catch (err) {
            setServerError(err.response?.data?.message || "Error al iniciar sesión.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-glow top" />
            <div className="auth-glow bottom" />

            <div className="auth-card">
                <h1 className="auth-title">Bienvenido</h1>

                {serverError && (
                    <div className="alert alert-error">⚠ {serverError}</div>
                )}

                <div className="form-group">
                    <label className="form-label">Usuario</label>
                    <input
                        name="username"
                        className={`form-input${errors.username ? " error" : ""}`}
                        placeholder="tu_usuario"
                        value={fields.username}
                        onChange={handleChange}
                        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                        autoComplete="username"
                    />
                    {errors.username && <p className="form-error">↑ {errors.username}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Contraseña</label>
                    <input
                        name="password"
                        type="password"
                        className={`form-input${errors.password ? " error" : ""}`}
                        placeholder="••••••••"
                        value={fields.password}
                        onChange={handleChange}
                        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                        autoComplete="current-password"
                    />
                    {errors.password && <p className="form-error">↑ {errors.password}</p>}
                </div>

                <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                    {loading ? <><span className="spinner" /> Verificando...</> : "→ Iniciar sesión"}
                </button>

                <p className="auth-link-row">
                    ¿Sin cuenta?{" "}
                    <Link to="/register" className="auth-link">Regístrate aquí</Link>
                </p>
            </div>
        </div>
    );
}