import bcrypt from "bcrypt";
import userModel from "../Models/userSchema.js";

export const signup = async (req, res) => {
  try {

    const { email, password, role } = req.body;

    // 1. Basic validation
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    // 2. Check existing user
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User is already registered"
      });
    }

    // 3. Hash password using :contentReference[oaicite:0]{index=0}
    const saltRounds = 10;

    const hashedPassword = await bcrypt.hash(
      password,
      saltRounds
    );

    // 4. Create user
    const newUser = await userModel.create({
      email,
      password: hashedPassword,
      role: role === "artist"
        ? "artist"
        : "user"
    });

    // 5. Remove password from response
    const userResponse = {
      _id: newUser._id,
      email: newUser.email,
      role: newUser.role
    };

    return res.status(201).json({
      message: "User registered successfully",
      user: userResponse
    });

  } catch (err) {

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });

  }
};