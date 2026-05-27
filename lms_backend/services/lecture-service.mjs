import Course from "../models/course.mjs";

import Lecture from "../models/lecture.mjs";


// ===============================
// CHECK COURSE ACCESS
// ===============================

function canManageCourse(
  user,
  course
) {
  return (
    user?.role ===
      "instructor" &&
    course.instructor
      .toString() ===
      (
        user._id ||
        user.id
      )?.toString()
  );
}


// ===============================
// FIND MANAGEABLE COURSE
// ===============================

async function findManageableCourse(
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
          "You cannot manage lectures for this course",
      };
    }

    return { course };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to verify course access",
    };
  }
}


// ===============================
// FETCH ALL LECTURES
// ===============================

export async function fetchLectures() {
  return Lecture.find()

    .populate(
      "course",
      "title"
    )

    .sort({
      createdAt: -1,
    });
}


// ===============================
// FETCH LECTURE BY ID
// ===============================

export async function fetchLectureById(
  id
) {
  return Lecture.findById(id)

    .populate(
      "course",
      "title"
    );
}


// ===============================
// CREATE LECTURE
// ===============================

export async function createLecture(
  user,
  courseId,
  lectureData
) {
  try {

    const {
      course,
      error,
      status,
    } =
      await findManageableCourse(
        user,
        courseId
      );

    if (error) {
      return {
        error,
        status,
      };
    }

    const {
      title,
      description,
      videoUrl,
      duration,
    } = lectureData;

    const lecture =
      await Lecture.create({
        title,

        description,

        videoUrl,

        duration,

        course: course._id,
      });

    // ADD LECTURE TO COURSE
    course.lectures.push(
      lecture._id
    );

    await course.save();

    return { lecture };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to create lecture",
    };
  }
}


// ===============================
// EDIT LECTURE
// ===============================

export async function editLecture(
  user,
  lectureId,
  updates
) {
  try {

    const lecture =
      await Lecture.findById(
        lectureId
      );

    if (!lecture) {
      return {
        status: 404,
        error:
          "Lecture not found",
      };
    }

    const {
      error,
      status,
    } =
      await findManageableCourse(
        user,
        lecture.course
      );

    if (error) {
      return {
        error,
        status,
      };
    }

    const allowedUpdates = [
      "title",
      "description",
      "videoUrl",
      "duration",
    ];

    for (const field of allowedUpdates) {
      if (
        updates[field] !==
        undefined
      ) {
        lecture[field] =
          updates[field];
      }
    }

    await lecture.save();

    return { lecture };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to update lecture",
    };
  }
}


// ===============================
// DELETE LECTURE
// ===============================

export async function removeLecture(
  user,
  lectureId
) {
  try {

    const lecture =
      await Lecture.findById(
        lectureId
      );

    if (!lecture) {
      return {
        status: 404,
        error:
          "Lecture not found",
      };
    }

    const {
      course,
      error,
      status,
    } =
      await findManageableCourse(
        user,
        lecture.course
      );

    if (error) {
      return {
        error,
        status,
      };
    }

    // REMOVE FROM COURSE
    course.lectures.pull(
      lecture._id
    );

    await course.save();

    // DELETE LECTURE
    await lecture.deleteOne();

    return {
      message:
        "Lecture deleted successfully",
    };

  } catch (error) {

    console.error(error);

    return {
      status: 500,
      error:
        "Failed to delete lecture",
    };
  }
}