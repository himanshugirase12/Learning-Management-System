import User from "../models/users.mjs";

import { compare } from "bcrypt";

import {
  generateToken,
} from "./jwt-service.mjs";


// ===============================
// CREATE USER (REGISTER)
// ===============================

export async function createUser(
  userData
) {
  try {
    await User.init();

    const newUser =
      await User.create(userData);

    return {
      user: {
        _id: newUser._id,
        firstName:
          newUser.firstName,
        lastName:
          newUser.lastName,
        email: newUser.email,
        role: newUser.role,
        profileImage:
          newUser.profileImage,
        bio: newUser.bio,
      },
    };
  } catch (ex) {

    // DUPLICATE EMAIL
    if (ex.code === 11000) {
      return {
        error:
          "Email already exists",
      };
    }

    return {
      error: ex.message,
    };
  }
}



// ===============================
// LOGIN USER
// ===============================

export async function authenticateUser({
  email,
  password,
}) {
  try {

    // FIND USER
    const existingUser =
      await User.findOne({
        email,
      });

    if (!existingUser) {
      return {
        error:
          "Invalid credentials",
      };
    }

    // CHECK PASSWORD
    const isMatch =
      await compare(
        password,
        existingUser.password
      );

    if (!isMatch) {
      return {
        error:
          "Invalid credentials",
      };
    }


    // ✅ CORRECT JWT PAYLOAD
    const token = generateToken({
      _id: existingUser._id,
      email:
        existingUser.email,
      role:
        existingUser.role,
    });


    return {
      user: {
        _id: existingUser._id,
        firstName:
          existingUser.firstName,
        lastName:
          existingUser.lastName,
        email:
          existingUser.email,
        role:
          existingUser.role,
        profileImage:
          existingUser.profileImage,
        bio:
          existingUser.bio,
      },

      token,
    };
  } catch (err) {
    return {
      error: err.message,
    };
  }
}