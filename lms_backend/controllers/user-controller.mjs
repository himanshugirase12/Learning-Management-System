import User from "../models/users.mjs";

import {
  createUser,
  deleteUser,
} from "../services/user-service.mjs";


// ===============================
// DELETE USER
// ===============================

export async function deleteUserHandler(
  req,
  res
) {
  try {
    const { userId } = req.params;

    const result =
      await deleteUser(userId);

    if (result.error) {
      return res.status(500).json({
        error: result.error,
      });
    }

    res.json({
      message:
        "User deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Failed to delete user",
    });
  }
}



// ===============================
// CREATE USER
// ===============================

export async function saveUser(
  req,
  res
) {
  try {
    const { error, user } =
      await createUser(req.body);

    if (error) {
      return res.status(500).json({
        error,
      });
    }

    res.json({
      message: "User saved",
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Failed to save user",
    });
  }
}



// ===============================
// GET PROFILE
// ===============================

export async function getProfile(
  req,
  res
) {
  try {

    // ✅ DEBUG
    console.log(
      "REQ USER:",
      req.user
    );

    // ✅ SUPPORT BOTH _id & id
    const userId =
      req.user?._id ||
      req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message:
          "Invalid token payload",
      });
    }

    const user =
      await User.findById(
        userId
      ).select("-password");

    if (!user) {
      return res.status(404).json({
        message:
          "User not found",
      });
    }

    res.json(user);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to fetch profile",
    });
  }
}



// ===============================
// UPDATE PROFILE
// ===============================

export async function updateProfile(
  req,
  res
) {
  try {

    // ✅ SUPPORT BOTH _id & id
    const userId =
      req.user?._id ||
      req.user?.id;

    if (!userId) {
      return res.status(401).json({
        message:
          "Invalid token payload",
      });
    }

    const {
      firstName,
      lastName,
      bio,
      profileImage,
    } = req.body;

    const updatedUser =
      await User.findByIdAndUpdate(
        userId,
        {
          firstName,
          lastName,
          bio,
          profileImage,
        },
        {
          new: true,
        }
      ).select("-password");

    res.json(updatedUser);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Failed to update profile",
    });
  }
}