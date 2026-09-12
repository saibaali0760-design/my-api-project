import Auth from "../model/AuthUser.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// REGISTER
export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      age,
      hobbies,
      gender,
      role
    } = req.body;

    const existingUser = await Auth.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await Auth.create({
      name,
      email,
      password: hashedPassword,
      age,
      hobbies,
      gender,
      role: role === 1 ? 1 : 0,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error occurred while registering user",
      error: error.message,
    });
  }
};



export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Auth.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Email not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "3d",
      }
    );

    res.status(200).json({
      message: "User logged in successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    res.status(500).json({
      message: "Error occurred while logging in user",
      error: error.message,
    });
  }
};



export const getAllUsers = async (req, res) => {
  try {
    const users = await Auth.find().select("-password");

    res.status(200).json({
      message: "Users fetched successfully",
      users,
    }); 

  } catch (error) {
    res.status(500).json({
      message: "Error getting users",
      error: error.message,
    });
  }
};