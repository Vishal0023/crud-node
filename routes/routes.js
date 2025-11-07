import express from "express";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { signup, login, logout } from "../controllers/authController.js";

const router = express.Router();

router.post("/create", createUser);      // Create
router.get("/getuser", getUsers);         // Read All
router.get("/getbyid/:id", getUserById);   // Read One
router.put("/updateuser/:id", updateUser);    // Update
router.delete("/deleteuser/:id", deleteUser); // Delete


router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);

export default router;
