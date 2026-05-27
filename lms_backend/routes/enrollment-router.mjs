import { Router } from "express";
import verifyToken from "../middleware/verify-token.mjs";
import {
    enrollUserHandler,
    getUserEnrollmentsHandler,
    completeLecture
} from "../controllers/enrollment-controller.mjs";

const router = new Router();

router.post("/", verifyToken, enrollUserHandler);
router.get("/", verifyToken, getUserEnrollmentsHandler);
router.patch("/:enrollmentId/lecture/:lectureId", verifyToken, completeLecture);
 

export default router;