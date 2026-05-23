import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, isAuthenticated, hasRole, signout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? "nav-btn active" : "nav-btn";

    const handleSignout = async () => {
        await signout();
    };

    return (
        <nav className="navbar">
            <Link to="/" className="navbar-brand">
                {"<"}JWT<span>Auth</span>{"/>"}
            </Link>

            <div className="nav-links">
                {/* ── RUTAS SIEMPRE VISIBLES ── */}
                <Link to="/public" className={isActive("/public")}>
                    🌐 Público
                </Link>

                {isAuthenticated ? (
                    <>
                        {/* ── RUTA USUARIO (todos los autenticados) ── */}
                        <Link to="/user" className={isActive("/user")}>
                            👤 Usuario
                        </Link>

                        {/* ── RUTA MODERADOR (solo moderadores y admins) ── */}
                        {(hasRole("moderator") || hasRole("admin")) && (
                            <Link to="/moderator" className={isActive("/moderator")}>
                                🛡️ Mod
                                <span className="nav-badge mod">MOD</span>
                            </Link>
                        )}

                        {/* ── RUTA ADMIN (solo admins) ── */}
                        {hasRole("admin") && (
                            <Link to="/admin" className={isActive("/admin")}>
                                ⚡ Admin
                                <span className="nav-badge admin">ADMIN</span>
                            </Link>
                        )}

                        <span className="nav-btn" style={{ color: "var(--accent2)", borderColor: "var(--accent2)" }}>
                            {user.username}
                        </span>

                        <button className="nav-btn danger" onClick={handleSignout}>
                            ⏻ Salir
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className={isActive("/login")}>Iniciar sesión</Link>
                        <Link to="/register" className={isActive("/register")}>Registrarse</Link>
                    </>
                )}
            </div>
        </nav>
    );
}