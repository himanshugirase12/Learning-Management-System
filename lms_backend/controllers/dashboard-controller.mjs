import {
    getStudentDashboard,
    getInstructorDashboard,
  } from "../services/dashboard-service.mjs";
  
  export async function getDashboard(req, res) {
    try {
      const user = req.user;
  
      // STUDENT DASHBOARD
      if (user.role === "student") {
        const dashboard =
          await getStudentDashboard(user._id);
  
        return res.json(dashboard);
      }
  
      // INSTRUCTOR DASHBOARD
      if (user.role === "instructor") {
        const dashboard =
          await getInstructorDashboard(user._id);
  
        return res.json(dashboard);
      }
  
      res.status(403).json({
        message: "Invalid role",
      });
    } catch (error) {
      console.error(error);
  
      res.status(500).json({
        message: "Failed to load dashboard",
      });
    }
  }