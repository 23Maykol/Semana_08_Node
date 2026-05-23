import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Public from "./pages/Public";

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <div className="app">
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Navigate to="/public" replace />} />
                        <Route path="/public" element={<Public />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Rutas protegidas */}
                        <Route path="/user" element={
                            <ProtectedRoute><Home /></ProtectedRoute>
                        } />
                        <Route path="/moderator" element={
                            <ProtectedRoute requiredRole="moderator"><Home /></ProtectedRoute>
                        } />
                        <Route path="/admin" element={
                            <ProtectedRoute requiredRole="admin"><Home /></ProtectedRoute>
                        } />
                    </Routes>
                </div>
            </BrowserRouter>
        </AuthProvider>
    );
}