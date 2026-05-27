import express from "express";

import verifyToken from "../middleware/verify-token.mjs";

import {
  getDashboard,
} from "../controllers/dashboard-controller.mjs";

const router = express.Router();


// GET DASHBOARD
router.get(
  "/",
  verifyToken,
  getDashboard
);

export default router;