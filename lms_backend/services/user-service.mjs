import User from "../models/users.mjs";
import Course from "../models/course.mjs";
import Lecture from "../models/lecture.mjs";
import Enrollment from "../models/enrollment.mjs";

export async function deleteUser(userId) {
    try {
        // fix field names
        await Enrollment.deleteMany({ user: userId });

        const courses = await Course.find({ instructor: userId });
        const courseIds = courses.map(c => c._id);

        await Lecture.deleteMany({ course: { $in: courseIds } });
        await Course.deleteMany({ instructor: userId });

        await User.findByIdAndDelete(userId);

        return { error: null, message: "User and related data deleted" };
    } catch (err) {
        return { error: err.message };
    }
}

export async function createUser(user) {
    try {
        await User.init();
        const newUser = new User(user);
        return { error: null, user: await newUser.save() };
    } catch (ex) {
        return { error: ex.message };
    }
}