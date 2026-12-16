
import express from "express";

import {
  googleAuth,
  logout,
  getCurrentUser,
} from "../controllers/auth.controller.js";

import { verifyJWT } from "../middleware/jwt.middleware.js";

const router = express.Router();

// 🌐 Google Login / Register
router.post("/google", googleAuth);

// 👤 Get Currently Logged-in User (Protected)
router.get("/me", verifyJWT, getCurrentUser);

// 🔴 Logout
router.post("/logout", logout);

export default router;
