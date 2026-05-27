import { authenticateUser, createUser } from "../services/auth-service.mjs";

export async function registerUser(req, res) {
  const { error } = await createUser(req.body);

  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ message: "User registered successfully" });
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ FIX: pass object
    const { user, token, error } = await authenticateUser({
      email,
      password,
    });

    if (error) {
      return res.status(401).json({ message: error });
    }

    res.json({
      token,
      user,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: err.message });
  }
};