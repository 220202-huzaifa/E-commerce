import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile
} from "../../controllers/UserControllers/UserAuth/userController.js";
import  protect  from "../../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getUserProfile);

export default router; // ✅ required for ES Modules
