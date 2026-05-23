import sequelize from "../config/database.js";
import User from "./user.model.js";
import Role from "./role.model.js";
import RefreshToken from "./refreshToken.model.js";

// ── ASOCIACIONES ─────────────────────────────────────────────────────────────
// Un usuario puede tener múltiples roles (many-to-many)
User.belongsToMany(Role, { through: "user_roles" });
Role.belongsToMany(User, { through: "user_roles" });

// Un usuario puede tener múltiples refresh tokens (one-to-many)
User.hasMany(RefreshToken, { as: "refreshTokens", foreignKey: "userId" });
RefreshToken.belongsTo(User, { foreignKey: "userId", as: "user" });

const db = { sequelize, User, Role, RefreshToken };

export default db;