import express from "express";
import { connect, disconnect } from "./config/db.mjs";
import chalk from "chalk";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();

import authRouter from "./routes/auth-router.mjs";
import userRouter from "./routes/user-router.mjs";
import courseRouter from "./routes/course-router.mjs";
import enrollmentRouter from "./routes/enrollment-router.mjs";
import lectureRouter from "./routes/lecture-router.mjs";
import dashboardRouter from "./routes/dashboard-router.mjs";

const app = express();


// ===============================
// CORS
// ===============================

app.use(
  cors({
    origin:
      process.env.FRONTEND_URL ||
      "http://localhost:5173",

    credentials: true,
  })
);


// ===============================
// MIDDLEWARES
// ===============================

app.use(express.json());

app.use(cookieParser());


// ===============================
// ROUTES
// ===============================

// DASHBOARD
app.use(
  "/api/dashboard",
  dashboardRouter
);

// AUTH
app.use(
  "/api/auth",
  authRouter
);

// USERS
app.use(
  "/api/users",
  userRouter
);

// COURSES
app.use(
  "/api/courses",
  courseRouter
);

// LECTURES
app.use(
  "/api/lectures",
  lectureRouter
);

// ENROLLMENTS
app.use(
  "/api/enrollments",
  enrollmentRouter
);


// ===============================
// HEALTH CHECK
// ===============================

app.get("/", (req, res) => {
  res.send("working 🚀");
});


// ===============================
// START SERVER
// ===============================

async function startServer() {
  try {
    await connect(
      process.env.CONNECTION_STRING
    );

    const PORT =
      process.env.PORT || 3000;

    const server = app.listen(
      PORT,
      () => {
        console.log(
          chalk.greenBright(
            `Server running on port ${PORT}`
          )
        );
      }
    );

    // GRACEFUL SHUTDOWN

    process.on(
      "SIGINT",
      async () => {
        console.log(
          chalk.yellow(
            "Shutting down..."
          )
        );

        await disconnect();

        server.close(() =>
          process.exit(0)
        );
      }
    );
  } catch (err) {
    console.error(
      chalk.red(
        "Failed to start server"
      ),
      err
    );

    process.exit(1);
  }
}

startServer();