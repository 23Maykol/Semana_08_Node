import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, requiredRole }) {
    const { isAuthenticated, hasRole } = useAuth();

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (requiredRole && !hasRole(requiredRole)) {
        return (
            <div className="page">
                <div className="dashboard">
                    <div className="alert alert-error">
                        🚫 Acceso denegado. No tienes el rol requerido: <strong>{requiredRole}</strong>
                    </div>
                </div>
            </div>
        );
    }

    return children;
}