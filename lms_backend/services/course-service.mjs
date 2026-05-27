import Course from "../models/course.mjs";

import Lecture from "../models/lecture.mjs";


// ===============================
// CHECK INSTRUCTOR
// ===============================

function isInstructor(user) {
  return (
    user?.role ===
    "instructor"
  );
}


// ===============================
// CHECK COURSE ACCESS
// ===============================

function canManageCourse(
  user,
  course
) {
  return (
    isInstructor(user) &&
    course.instructor
      .toString() ===
      (
        user._id ||
        user.id
      )?.toString()
  );
}


// ===============================
// FETCH ALL COURSES
// ===============================

export async function fetchCourses() {
  return Course.find()

    .populate(
      "instructor",
      "firstName lastName email"
    )

    .select("-lectures")

    .sort({
      createdAt: -1,
    });
}


// ===============================
// FETCH COURSE BY ID
// ===============================

export async function fetchCourseById(
  id
) {
  return Course.findById(id)

    .populate(
      "instructor",
      "firstName lastName email"
    )

    .populate("lectures");
}


// ===============================
// CREATE NEW COURSE
// ===============================

export async function createNewCourse(
  user,
  courseData
) {
  try {

    // ROLE CHECK
    if (!isInstructor(user)) {
      return {
        status: 403,
        error:
          "Only instructors can create courses",
      };
    }

    const {
      title,
      description,
      thumbnail,
    } = courseData;

    // ✅ SUPPORT BOTH _id & id
    const instructorId =
      user._id || user.id;

    if (!instructorId) {
      return {
        status: 401,
        error:
          "Invalid instructor token",
      };
    }

    const course =
      await Course.create({
        title,

        description,

        thumbnail,

        instructor:
          instructorId,

        totalStudents: 0,
      });

    return { course };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to create course",
    };
  }
}


// ===============================
// EDIT COURSE
// ===============================

export async function editCourse(
  user,
  courseId,
  updates
) {
  try {

    const course =
      await Course.findById(
        courseId
      );

    if (!course) {
      return {
        status: 404,
        error:
          "Course not found",
      };
    }

    if (
      !canManageCourse(
        user,
        course
      )
    ) {
      return {
        status: 403,
        error:
          "You cannot update this course",
      };
    }

    const allowedUpdates = [
      "title",
      "description",
      "thumbnail",
    ];

    for (const field of allowedUpdates) {
      if (
        updates[field] !==
        undefined
      ) {
        course[field] =
          updates[field];
      }
    }

    await course.save();

    return { course };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to update course",
    };
  }
}


// ===============================
// DELETE COURSE
// ===============================

export async function removeCourse(
  user,
  courseId
) {
  try {

    const course =
      await Course.findById(
        courseId
      );

    if (!course) {
      return {
        status: 404,
        error:
          "Course not found",
      };
    }

    if (
      !canManageCourse(
        user,
        course
      )
    ) {
      return {
        status: 403,
        error:
          "You cannot delete this course",
      };
    }

    // DELETE LECTURES
    await Lecture.deleteMany({
      course: course._id,
    });

    // DELETE COURSE
    await course.deleteOne();

    return {
      message:
        "Course deleted successfully",
    };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to delete course",
    };
  }
}