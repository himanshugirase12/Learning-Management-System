import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

const usersSchema = new Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["student", "instructor"],
      default: "student",
    },

    // PROFILE IMAGE
    profileImage: {
      type: String,
      default: "",
    },

    // USER BIO
    bio: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);



// HASH PASSWORD
usersSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(
    this.password,
    10
  );
});



// COMPARE PASSWORD
usersSchema.methods.comparePassword =
  async function (password) {
    return await bcrypt.compare(
      password,
      this.password
    );
  };

export default model("User", usersSchema);