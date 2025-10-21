import express from "express";
import {loginAdmin} from "../../controllers/AdminControllers/AdminAuth/adminController.js"

const router = express.Router();

router.post("/login",loginAdmin);

export default router;