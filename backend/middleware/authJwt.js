import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import db from "../models/index.js";
dotenv.config();

const { User } = db;

// ── VERIFICAR TOKEN ──────────────────────────────────────────────────────────
export const verifyToken = async (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];

    if (!token) {
        return res.status(403).json({ message: "No se proporcionó token." });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Token inválido o expirado." });
    }
};

// ── VERIFICAR ROL: ADMIN ─────────────────────────────────────────────────────
export const isAdmin = async (req, res, next) => {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();
    if (roles.some((r) => r.name === "admin")) return next();
    return res.status(403).json({ message: "Requiere rol de Administrador." });
};

// ── VERIFICAR ROL: MODERADOR ─────────────────────────────────────────────────
export const isModerator = async (req, res, next) => {
    const user = await User.findByPk(req.userId);
    const roles = await user.getRoles();
    if (roles.some((r) => r.name === "moderator")) return next();
    return res.status(403).json({ message: "Requiere rol de Moderador." });
};