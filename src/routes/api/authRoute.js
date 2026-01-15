import express from "express";
import { activeSessions, loginUser, logoutUser, refreshToken, registerUser, whoami } from "../../controllers/auth/index.js";
import validateSchema from "../../middlewares/validateSchema.js";
import registerSchema from "../../validators/registerSchema.js";
import authMiddleware from "../../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", validateSchema(registerSchema), registerUser);
router.post("/login", loginUser);
router.post("/refresh-token", refreshToken); 
router.post("/logout", authMiddleware, logoutUser);
router.get("/active-sessions", authMiddleware, activeSessions);
router.get("/whoami", authMiddleware, whoami)
export default router;