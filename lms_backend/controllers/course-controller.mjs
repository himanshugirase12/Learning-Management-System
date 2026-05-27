import Course from "../models/course.mjs";

import {
  fetchCourses,
  fetchCourseById,
  createNewCourse,
  editCourse,
  removeCourse,
} from "../services/course-service.mjs";


// ===============================
// GET ALL COURSES
// ===============================

export async function getCourses(
  req,
  res
) {
  try {

    const courses =
      await fetchCourses();

    res.json(courses);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to fetch courses",
    });
  }
}



// ===============================
// GET COURSE BY ID
// ===============================

export async function getCourseById(
  req,
  res
) {
  try {

    const course =
      await fetchCourseById(
        req.params.id
      );

    if (!course) {
      return res
        .status(404)
        .json({
          message:
            "Course not found",
        });
    }

    res.json(course);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to fetch course",
    });
  }
}



// ===============================
// GET INSTRUCTOR COURSES
// ===============================

export async function getInstructorCourses(
  req,
  res
) {
  try {

    // AUTH CHECK
    if (!req.user) {
      return res.status(401).json({
        message:
          "Unauthorized",
      });
    }

    // USER ID
    const userId =
      req.user._id;

    // ✅ DIRECT QUERY
    const courses =
      await Course.find({
        instructor: userId,
      })

        .populate(
          "lectures"
        )

        .sort({
          createdAt: -1,
        });

    res.json(courses);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to fetch instructor courses",
    });
  }
}



// ===============================
// CREATE COURSE
// ===============================

export async function createCourse(
  req,
  res
) {
  try {

    // AUTH CHECK
    if (!req.user) {
      return res.status(401).json({
        message:
          "Unauthorized",
      });
    }

    // ROLE CHECK
    if (
      req.user.role !==
      "instructor"
    ) {
      return res
        .status(403)
        .json({
          message:
            "Only instructors can create courses",
        });
    }

    const courseData = {
      ...req.body,

      thumbnail:
        req.file?.path || "",
    };

    const {
      course,
      error,
      status,
    } =
      await createNewCourse(
        req.user,
        courseData
      );

    if (error) {
      return res
        .status(status)
        .json({
          message: error,
        });
    }

    res
      .status(201)
      .json(course);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to create course",
    });
  }
}



// ===============================
// UPDATE COURSE
// ===============================

export async function updateCourse(
  req,
  res
) {
  try {

    // AUTH CHECK
    if (!req.user) {
      return res.status(401).json({
        message:
          "Unauthorized",
      });
    }

    // ROLE CHECK
    if (
      req.user.role !==
      "instructor"
    ) {
      return res
        .status(403)
        .json({
          message:
            "Only instructors can update courses",
        });
    }

    const {
      course,
      error,
      status,
    } = await editCourse(
      req.user,
      req.params.id,
      req.body
    );

    if (error) {
      return res
        .status(status)
        .json({
          message: error,
        });
    }

    res.json(course);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to update course",
    });
  }
}



// ===============================
// DELETE COURSE
// ===============================

export async function deleteCourse(
  req,
  res
) {
  try {

    // AUTH CHECK
    if (!req.user) {
      return res.status(401).json({
        message:
          "Unauthorized",
      });
    }

    // ROLE CHECK
    if (
      req.user.role !==
      "instructor"
    ) {
      return res
        .status(403)
        .json({
          message:
            "Only instructors can delete courses",
        });
    }

    const {
      message,
      error,
      status,
    } = await removeCourse(
      req.user,
      req.params.id
    );

    if (error) {
      return res
        .status(status)
        .json({
          message: error,
        });
    }

    res.json({
      message,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to delete course",
    });
  }
}