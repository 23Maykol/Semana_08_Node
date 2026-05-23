import express from "express";
import { signup, signin, refreshToken, signout } from "../controllers/auth.controller.js";
import {
    checkDuplicateUsernameOrEmail,
    checkRolesExisted,
} from "../middleware/verifySignup.js";

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", [checkDuplicateUsernameOrEmail, checkRolesExisted], signup);

// POST /api/auth/signin
router.post("/signin", signin);

// POST /api/auth/refreshtoken  ← NUEVO
router.post("/refreshtoken", refreshToken);

// POST /api/auth/signout       ← NUEVO
router.post("/signout", signout);

export default router;