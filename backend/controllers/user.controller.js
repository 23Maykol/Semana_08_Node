// ── RUTAS PROTEGIDAS POR ROL ─────────────────────────────────────────────────

export const allAccess = (req, res) => {
    res.json({ message: "Contenido público — accesible por todos." });
};

export const userBoard = (req, res) => {
    res.json({ message: "Contenido de Usuario — solo usuarios autenticados." });
};

export const moderatorBoard = (req, res) => {
    res.json({ message: "Panel de Moderador — solo moderadores." });
};

export const adminBoard = (req, res) => {
    res.json({ message: "Panel de Administrador — solo administradores." });
};