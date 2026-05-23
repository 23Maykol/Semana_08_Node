import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./models/index.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

// ── MIDDLEWARES ───────────────────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// ── RUTAS ─────────────────────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/test", userRoutes);

// ── SINCRONIZAR BD E INICIAR SERVIDOR ─────────────────────────────────────────
const PORT = process.env.PORT || 8080;

db.sequelize.sync({ alter: true }).then(async () => {
    console.log("✅ Base de datos sincronizada.");

    // Insertar roles si no existen
    const roles = ["user", "moderator", "admin"];
    for (const name of roles) {
        await db.Role.findOrCreate({ where: { name } });
    }
    console.log("✅ Roles verificados.");

    app.listen(PORT, () => {
        console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
}).catch((err) => {
    console.error("❌ Error al sincronizar BD:", err);
});