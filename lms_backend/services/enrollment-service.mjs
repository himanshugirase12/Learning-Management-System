import Enrollment from "../models/enrollment.mjs";

import Course from "../models/course.mjs";


// ===============================
// ENROLL IN COURSE
// ===============================

export async function enrollInCourse(
  user,
  courseId
) {
  try {

    // ✅ SUPPORT BOTH _id & id
    const userId =
      user._id || user.id;

    if (!userId) {
      return {
        error:
          "Invalid user token",
        status: 401,
      };
    }

    // CHECK COURSE EXISTS
    const course =
      await Course.findById(
        courseId
      );

    if (!course) {
      return {
        error:
          "Course not found",
        status: 404,
      };
    }

    // CHECK ALREADY ENROLLED
    const existingEnrollment =
      await Enrollment.findOne({
        user: userId,
        course: courseId,
      });

    if (existingEnrollment) {
      return {
        error:
          "Already enrolled in this course",
        status: 400,
      };
    }

    // CREATE ENROLLMENT
    const enrollment =
      await Enrollment.create({
        user: userId,

        course: courseId,

        completedLectures: [],

        progress: 0,
      });

    // INCREASE STUDENT COUNT
    course.totalStudents =
      (course.totalStudents ||
        0) + 1;

    await course.save();

    return { enrollment };

  } catch (err) {

    console.error(err);

    return {
      error:
        err.message,
      status: 400,
    };
  }
}


// ===============================
// FETCH USER ENROLLMENTS
// ===============================

export async function fetchUserEnrollments(
  userId
) {
  try {

    return await Enrollment.find({
      user: userId,
    })

      .populate("course")

      .sort({
        createdAt: -1,
      });

  } catch (error) {

    console.error(error);

    return [];
  }
}


// ===============================
// MARK LECTURE COMPLETE
// ===============================

export async function markLectureComplete(
  user,
  enrollmentId,
  lectureId
) {
  try {

    const userId =
      user._id || user.id;

    const enrollment =
      await Enrollment.findById(
        enrollmentId
      )

        .populate("course");

    if (!enrollment) {
      return {
        error:
          "Enrollment not found",
        status: 404,
      };
    }

    // SECURITY CHECK
    if (
      enrollment.user.toString() !==
      userId.toString()
    ) {
      return {
        error:
          "Unauthorized",
        status: 403,
      };
    }

    // ADD COMPLETED LECTURE
    if (
      !enrollment.completedLectures.includes(
        lectureId
      )
    ) {
      enrollment.completedLectures.push(
        lectureId
      );
    }

    // CALCULATE PROGRESS
    const totalLectures =
      enrollment.course
        ?.lectures?.length ||
      0;

    if (totalLectures > 0) {
      enrollment.progress =
        Math.round(
          (
            enrollment
              .completedLectures
              .length /
            totalLectures
          ) * 100
        );
    }

    await enrollment.save();

    return { enrollment };

  } catch (err) {

    console.error(err);

    return {
      error:
        err.message,
      status: 400,
    };
  }
}