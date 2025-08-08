import { Router } from "express";
const router = Router();

import { getAllUser, getSearchUser } from "../controllers/usercontroller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

router.get("/search", authMiddleware, getSearchUser)
router.get("/list", authMiddleware, getAllUser)

export default router;
