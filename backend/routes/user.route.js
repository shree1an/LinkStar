import { Router } from "express";
const router = Router();

import { getAllUser, getSearchUser, getProfile, updateProfile } from "../controllers/usercontroller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

router.get("/search", authMiddleware, getSearchUser)
router.get("/list", authMiddleware, getAllUser)
router.get("/profile", authMiddleware, getProfile)
router.patch("/updateProfile", authMiddleware, updateProfile)

export default router;
