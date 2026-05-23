import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ── VALIDACIÓN FRONTEND ───────────────────────────────────────────────────────
const validate = (fields) => {
    const errors = {};
    if (!fields.username.trim()) errors.username = "El usuario es requerido.";
    else if (fields.username.length < 3) errors.username = "Mínimo 3 caracteres.";
    else if (fields.username.length > 20) errors.username = "Máximo 20 caracteres.";
    else if (!/^[a-zA-Z0-9_]+$/.test(fields.username)) errors.username = "Solo letras, números y _";

    if (!fields.email.trim()) errors.email = "El correo es requerido.";
    else if (!/^\S+@\S+\.\S+$/.test(fields.email)) errors.email = "Correo inválido.";

    if (!fields.password) errors.password = "La contraseña es requerida.";
    else if (fields.password.length < 6) errors.password = "Mínimo 6 caracteres.";

    if (fields.password !== fields.confirm) errors.confirm = "Las contraseñas no coinciden.";

    return errors;
};

export default function Register() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [fields, setFields] = useState({ username: "", email: "", password: "", confirm: "" });
    const [selectedRoles, setSelectedRoles] = useState(["user"]);
    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFields({ ...fields, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const toggleRole = (role) => {
        setSelectedRoles((prev) =>
            prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
        );
    };

    const handleSubmit = async () => {
        const validationErrors = validate(fields);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);
        setServerError("");
        setSuccess("");
        try {
            await signup(fields.username, fields.email, fields.password, selectedRoles);
            setSuccess("¡Cuenta creada! Redirigiendo al login...");
            setTimeout(() => navigate("/login"), 1800);
        } catch (err) {
            setServerError(err.response?.data?.message || "Error al registrar.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-glow top" />
            <div className="auth-glow bottom" />

            <div className="auth-card">
                <h1 className="auth-title">Crear cuenta</h1>

                {serverError && <div className="alert alert-error">⚠ {serverError}</div>}
                {success && <div className="alert alert-success">✓ {success}</div>}

                <div className="form-group">
                    <label className="form-label">Usuario</label>
                    <input name="username" className={`form-input${errors.username ? " error" : ""}`}
                        placeholder="mi_usuario" value={fields.username} onChange={handleChange} />
                    {errors.username && <p className="form-error">↑ {errors.username}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Correo electrónico</label>
                    <input name="email" type="email" className={`form-input${errors.email ? " error" : ""}`}
                        placeholder="usuario@correo.com" value={fields.email} onChange={handleChange} />
                    {errors.email && <p className="form-error">↑ {errors.email}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Contraseña</label>
                    <input name="password" type="password" className={`form-input${errors.password ? " error" : ""}`}
                        placeholder="••••••••" value={fields.password} onChange={handleChange} autoComplete="new-password" />
                    {errors.password && <p className="form-error">↑ {errors.password}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label">Confirmar contraseña</label>
                    <input name="confirm" type="password" className={`form-input${errors.confirm ? " error" : ""}`}
                        placeholder="••••••••" value={fields.confirm} onChange={handleChange} autoComplete="new-password" />
                    {errors.confirm && <p className="form-error">↑ {errors.confirm}</p>}
                </div>

                {/* ── SELECCIÓN DE ROLES ── */}
                <div className="form-group">
                    <label className="form-label">Roles del usuario</label>
                    <div className="form-checkbox-row">
                        {["user", "moderator", "admin"].map((role) => (
                            <label key={role} className="form-checkbox-item">
                                <input type="checkbox" checked={selectedRoles.includes(role)}
                                    onChange={() => toggleRole(role)} />
                                {role}
                            </label>
                        ))}
                    </div>
                </div>

                <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                    {loading ? <><span className="spinner" /> Creando cuenta...</> : "→ Registrarse"}
                </button>

                <p className="auth-link-row">
                    ¿Ya tienes cuenta?{" "}
                    <Link to="/login" className="auth-link">Inicia sesión</Link>
                </p>
            </div>
        </div>
    );
}