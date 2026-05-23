import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

// ── MODELO RefreshToken ──────────────────────────────────────────────────────
// Guarda los refresh tokens asociados a cada usuario.
// Al hacer signout, se elimina el token de esta tabla (invalidación).
const RefreshToken = sequelize.define("refreshTokens", {
    token: {
        type: DataTypes.STRING(512),
        allowNull: false,
        unique: true,
    },
    expiryDate: {
        type: DataTypes.DATE,
        allowNull: false,
    },
});

// Método estático: verifica si el token ya expiró
RefreshToken.verifyExpiration = (token) => {
    return token.expiryDate.getTime() < new Date().getTime();
};

export default RefreshToken;