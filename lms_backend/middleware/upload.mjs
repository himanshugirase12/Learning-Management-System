import multer from "multer";

import {
  CloudinaryStorage,
} from "multer-storage-cloudinary";

import cloudinary from "../config/cloudinary.mjs";

const storage = new CloudinaryStorage({
  cloudinary,

  params: {
    folder: "lms-thumbnails",

    allowed_formats: [
      "jpg",
      "jpeg",
      "png",
      "webp",
    ],
  },
});

const upload = multer({ storage });

export default upload;