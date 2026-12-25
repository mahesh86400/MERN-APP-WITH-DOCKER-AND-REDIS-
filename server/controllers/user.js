import jwt from "jsonwebtoken";
import { User } from "../models/user.js";
import bcrypt from "bcrypt";
export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!fullName || !email || !password) {
      return res.status(403).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = await User.findOne({ email });
    if (user) {
      return res.status(403).json({
        success: false,
        message: "This email is already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      fullName,
      email,
      password: hashedPassword,
    });
    return res.status(201).json({
      success: true,
      message: "account created successfully",
    });
  } catch (error) {
    console.log(error.message);
  }
};

export const login = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;
    if (!email || !password) {
      return res.status(403).json({
        success: false,
        message: "All fields are required",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(403).json({
        success: false,
        message: "user not registered yet login first !",
      });
    }
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(403).json({
        success: false,
        message: "incorrect email or password ",
      });
    }

    //setting jwt
    const token = await jwt.sign({ userId: user._id }, process.env.SECRET_KEY);
    const isProduction = process.env.NODE_ENV === "production";
    const sameSite = isProduction ? "none" : "strict";

    return res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite,
        secure: isProduction,
        maxAge: 24 * 60 * 60 * 1000,
      })
      .json({
        success: true,
        message: `welcome back user ${user.fullName}`,
      });
  } catch (error) {}
};

export const logout = async (req, res) => {
  try {
    const isProduction = process.env.NODE_ENV === "production";
    const sameSite = isProduction ? "none" : "strict";

    return res
      .status(200)
      .cookie("token", "", {
        httpOnly: true,
        sameSite,
        secure: isProduction,
        maxAge: 0,
      })
      .json({
        success: true,
        message: `User logout successfully`,
      });
  } catch (error) {
    console.log(error);
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.id).select("fullName email");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Could not load user",
    });
  }
};
