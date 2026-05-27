import { Router } from "express";

import upload from "../middleware/upload.mjs";

import verifyToken from "../middleware/verify-token.mjs";

import {
  createCourse,
  deleteCourse,
  getCourseById,
  getCourses,
  getInstructorCourses,
  updateCourse,
} from "../controllers/course-controller.mjs";

import {
  addLectureToCourse,
} from "../controllers/lecture-controller.mjs";

const router = new Router();


// ===============================
// GET ALL COURSES
// ===============================

router.get(
  "/",
  getCourses
);


// ===============================
// GET INSTRUCTOR COURSES
// IMPORTANT: KEEP ABOVE /:id
// ===============================

router.get(
  "/instructor/my-courses",
  verifyToken,
  getInstructorCourses
);


// ===============================
// GET SINGLE COURSE
// ===============================

router.get(
  "/:id",
  getCourseById
);


// ===============================
// CREATE COURSE
// ===============================

router.post(
  "/",
  verifyToken,
  upload.single("thumbnail"),
  createCourse
);


// ===============================
// UPDATE COURSE
// ===============================

router.patch(
  "/:id",
  verifyToken,
  upload.single("thumbnail"),
  updateCourse
);


// ===============================
// DELETE COURSE
// ===============================

router.delete(
  "/:id",
  verifyToken,
  deleteCourse
);


// ===============================
// ADD LECTURE
// ===============================

router.post(
  "/:id/lectures",
  verifyToken,
  addLectureToCourse
);

export default router;