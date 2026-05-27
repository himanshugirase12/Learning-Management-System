import {
    enrollInCourse,
    fetchUserEnrollments,
    markLectureComplete,
  } from "../services/enrollment-service.mjs";
  
  
  // ===============================
  // ENROLL USER IN COURSE
  // ===============================
  
  export async function enrollUserHandler(
    req,
    res
  ) {
    try {
  
      const { courseId } =
        req.body;
  
      // VALIDATION
      if (!courseId) {
        return res.status(400).json({
          message:
            "Course ID is required",
        });
      }
  
      const {
        enrollment,
        error,
        status,
      } =
        await enrollInCourse(
          req.user,
          courseId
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
        .json(enrollment);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message:
          "Failed to enroll in course",
      });
    }
  }
  
  
  
  // ===============================
  // GET USER ENROLLMENTS
  // ===============================
  
  export async function getUserEnrollmentsHandler(
    req,
    res
  ) {
    try {
  
      // ✅ NORMALIZED USER ID
      const userId =
        req.user._id;
  
      const enrollments =
        await fetchUserEnrollments(
          userId
        );
  
      res.json(enrollments);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message:
          "Failed to fetch enrollments",
      });
    }
  }
  
  
  
  // ===============================
  // COMPLETE LECTURE
  // ===============================
  
  export async function completeLecture(
    req,
    res
  ) {
    try {
  
      const {
        enrollmentId,
        lectureId,
      } = req.params;
  
      const {
        enrollment,
        error,
        status,
      } =
        await markLectureComplete(
          req.user,
          enrollmentId,
          lectureId
        );
  
      if (error) {
        return res
          .status(status)
          .json({
            message: error,
          });
      }
  
      res.json(enrollment);
  
    } catch (error) {
  
      console.error(error);
  
      res.status(500).json({
        message:
          "Failed to complete lecture",
      });
    }
  }