import { Router } from "express";

import verifyToken from "../middleware/verify-token.mjs";

import {
  saveUser,
  deleteUserHandler,
  getProfile,
  updateProfile,
} from "../controllers/user-controller.mjs";

const router = new Router();


// CREATE USER
router.post("/", saveUser);


// DELETE USER
router.delete(
  "/:userId",
  deleteUserHandler
);


// GET PROFILE
router.get(
  "/profile",
  verifyToken,
  getProfile
);


// UPDATE PROFILE
router.patch(
  "/profile",
  verifyToken,
  updateProfile
);

export default router;