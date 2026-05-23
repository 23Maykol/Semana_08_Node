import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
import db from "../models/index.js";
dotenv.config();

const { User, Role, RefreshToken } = db;

// ── REGISTRO ─────────────────────────────────────────────────────────────────
export const signup = async (req, res) => {
    try {
        const { username, email, password, roles } = req.body;

        const hashedPassword = bcrypt.hashSync(password, 10);
        const user = await User.create({ username, email, password: hashedPassword });

        if (roles && roles.length > 0) {
            const roleRecords = await Role.findAll({ where: { name: roles } });
            await user.setRoles(roleRecords);
        } else {
            // Por defecto: rol 'user'
            const defaultRole = await Role.findOne({ where: { name: "user" } });
            await user.setRoles([defaultRole]);
        }

        res.status(201).json({ message: "Usuario registrado exitosamente." });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ── INICIO DE SESIÓN ─────────────────────────────────────────────────────────
export const signin = async (req, res) => {
    try {
        const user = await User.findOne({ where: { username: req.body.username } });
        if (!user) return res.status(404).json({ message: "Usuario no encontrado." });

        const isValid = bcrypt.compareSync(req.body.password, user.password);
        if (!isValid) return res.status(401).json({ message: "Contraseña incorrecta." });

        // Generar access token (expira en 15 min)
        const accessToken = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: Number(process.env.JWT_EXPIRATION) }
        );

        // Generar refresh token (expira en 24h) y guardarlo en BD
        const expiryDate = new Date();
        expiryDate.setSeconds(expiryDate.getSeconds() + Number(process.env.JWT_REFRESH_EXPIRATION));

        const refreshToken = await RefreshToken.create({
            token: uuidv4(),
            userId: user.id,
            expiryDate,
        });

        const roles = await user.getRoles();
        const roleNames = roles.map((r) => `ROLE_${r.name.toUpperCase()}`);

        res.json({
            id: user.id,
            username: user.username,
            email: user.email,
            roles: roleNames,
            accessToken,
            refreshToken: refreshToken.token,
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ── REFRESH TOKEN ─────────────────────────────────────────────────────────────
// POST /api/auth/refreshtoken
// Recibe el refreshToken y devuelve un nuevo accessToken
export const refreshToken = async (req, res) => {
    const { refreshToken: requestToken } = req.body;

    if (!requestToken) {
        return res.status(403).json({ message: "Se requiere Refresh Token." });
    }

    try {
        const tokenRecord = await RefreshToken.findOne({ where: { token: requestToken } });
        if (!tokenRecord) {
            return res.status(403).json({ message: "Refresh Token no encontrado." });
        }

        // Verificar si el refresh token expiró
        if (RefreshToken.verifyExpiration(tokenRecord)) {
            await tokenRecord.destroy();
            return res.status(403).json({
                message: "Refresh Token expirado. Por favor inicia sesión nuevamente.",
            });
        }

        // Generar nuevo access token
        const newAccessToken = jwt.sign(
            { id: tokenRecord.userId },
            process.env.JWT_SECRET,
            { expiresIn: Number(process.env.JWT_EXPIRATION) }
        );

        res.json({ accessToken: newAccessToken });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ── CERRAR SESIÓN ─────────────────────────────────────────────────────────────
// POST /api/auth/signout
// Invalida el refresh token eliminándolo de la BD
export const signout = async (req, res) => {
    const { refreshToken: requestToken } = req.body;
    try {
        await RefreshToken.destroy({ where: { token: requestToken } });
        res.json({ message: "Sesión cerrada exitosamente." });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};