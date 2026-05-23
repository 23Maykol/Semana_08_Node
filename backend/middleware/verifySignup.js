import db from "../models/index.js";
const { User, Role } = db;

const VALID_ROLES = ["user", "moderator", "admin"];

// ── VERIFICAR DUPLICADOS ─────────────────────────────────────────────────────
export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
    try {
        // Verificar username
        const userByUsername = await User.findOne({ where: { username: req.body.username } });
        if (userByUsername) {
            return res.status(400).json({ message: "El nombre de usuario ya está en uso." });
        }
        // Verificar email
        const userByEmail = await User.findOne({ where: { email: req.body.email } });
        if (userByEmail) {
            return res.status(400).json({ message: "El correo electrónico ya está en uso." });
        }
        next();
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ── VERIFICAR ROLES VÁLIDOS ──────────────────────────────────────────────────
export const checkRolesExisted = (req, res, next) => {
    if (req.body.roles) {
        for (const role of req.body.roles) {
            if (!VALID_ROLES.includes(role)) {
                return res.status(400).json({ message: `El rol '${role}' no existe.` });
            }
        }
    }
    next();
};