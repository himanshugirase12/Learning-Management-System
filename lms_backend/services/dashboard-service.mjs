import User from "../models/users.mjs";
import Course from "../models/course.mjs";
import Enrollment from "../models/enrollment.mjs";


// ===============================
// STUDENT DASHBOARD
// ===============================

export async function getStudentDashboard(
  userId
) {
  // USER DETAILS
  const user = await User.findById(userId)
    .select("-password");

  // USER ENROLLMENTS
  const enrollments =
    await Enrollment.find({
      user: userId,
    }).populate({
      path: "course",
      populate: {
        path: "lectures",
      },
    });

  // TOTAL ENROLLED COURSES
  const totalEnrolled =
    enrollments.length;

  // OVERALL PROGRESS
  let overallProgress = 0;

  if (totalEnrolled > 0) {
    const totalProgress =
      enrollments.reduce(
        (acc, enrollment) =>
          acc + enrollment.progress,
        0
      );

    overallProgress =
      Math.round(
        totalProgress / totalEnrolled
      );
  }

  return {
    role: "student",

    user,

    enrollments,

    totalEnrolled,

    overallProgress,
  };
}


// ===============================
// INSTRUCTOR DASHBOARD
// ===============================

export async function getInstructorDashboard(
  userId
) {
  // USER DETAILS
  const user = await User.findById(userId)
    .select("-password");

  // CREATED COURSES
  const createdCourses =
    await Course.find({
      instructor: userId,
    }).populate("lectures");

  // TOTAL COURSES
  const totalCourses =
    createdCourses.length;

  // TOTAL STUDENTS
  const totalStudents =
    createdCourses.reduce(
      (acc, course) =>
        acc + (course.totalStudents || 0),
      0
    );

  // TOTAL LECTURES
  const totalLectures =
    createdCourses.reduce(
      (acc, course) =>
        acc + course.lectures.length,
      0
    );

  return {
    role: "instructor",

    user,

    createdCourses,

    totalCourses,

    totalStudents,

    totalLectures,
  };
}