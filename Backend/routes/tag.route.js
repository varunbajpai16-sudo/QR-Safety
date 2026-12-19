
import express from "express";

import {
  createTag,
  getMyTags,
  getTagById,
  updateTag,
  deleteTag,
  scanTag,
} from "../controllers/tag.controller.js";

import { verifyJWT } from "../middleware/jwt.middleware.js";

const router = express.Router();


// Public QR scanning
router.post("/scan/:publicToken", scanTag);
// verifyJWTed routes
router.post("/create", verifyJWT, createTag);

router.get("/my-tags", verifyJWT, getMyTags);

router.get("/:id", verifyJWT, getTagById);

router.put("/:id", verifyJWT, updateTag);

router.delete("/:id", verifyJWT, deleteTag);

export default router;
