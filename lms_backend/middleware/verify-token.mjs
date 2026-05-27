import jwt from "jsonwebtoken";

export default function verifyToken(
  req,
  res,
  next
) {
  try {

    const authHeader =
      req.headers.authorization;

    // NO TOKEN
    if (!authHeader) {
      return res.status(401).json({
        message:
          "No token provided",
      });
    }

    // GET TOKEN
    const token =
      authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message:
          "Invalid token format",
      });
    }

    // VERIFY TOKEN
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // NORMALIZED USER
    req.user = {
      _id: decoded._id,
      email: decoded.email,
      role: decoded.role,
    };

    next();

  } catch (error) {

    console.error(error);

    return res.status(401).json({
      message:
        "Invalid or expired token",
    });
  }
}