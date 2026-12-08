import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * @name registerUserController
 * @description Controller function to handle user registration. It checks if the user already exists, hashes the password, creates a new user, generates a JWT token, and sends a response.
 * @access public 
 */
const registerUserController = async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if the user already exists in the database
  const userExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (userExist) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Hash the password before saving it to the database

  const hashedPassword = await bcrypt.hash(password, 10);

  // Create a new user instance
  const user = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });

  // Generate a JWT token for the user
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  // Set the token in a cookie
  res.cookie("token", token);

  // Send a success response with the user data
  res.status(201).json({
    message: "User registered successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
};

export default { registerUserController };
