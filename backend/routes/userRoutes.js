import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  getProfile,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/profile", getProfile);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

export default router;