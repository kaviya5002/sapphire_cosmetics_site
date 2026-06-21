import express from "express";
import { adminSignup, adminLogin, getAllUsers, updateUser, deleteUser, getDashboardStats } from "../controllers/adminController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", adminSignup);
router.post("/login", adminLogin);
router.get("/users", protect, adminOnly, getAllUsers);
router.put("/users/:id", protect, adminOnly, updateUser);
router.delete("/users/:id", protect, adminOnly, deleteUser);
router.get("/dashboard", protect, adminOnly, getDashboardStats);

export default router;