import bcrypt from "bcrypt";
import { EncryptJWT } from "jose";
import UserAuth from "../models/AuthModel.js";

// ✅ SIGNUP
export const signup = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    if (!name || !email || !password || !address?.city || !address?.country) {
      return res.status(422).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    const existingUser = await UserAuth.findOne({ email });
    if (existingUser) {
      return res.status(422).json({
        success: false,
        message: "User already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(password, salt);


    const newUser = await UserAuth.create({
      name,
      email,
      password: hashedPass,
      address,
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully!",
      user: newUser,
    });
  } catch (error) {
    console.error("Signup error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ✅ LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(401).json({
        success: false,
        message: "Email & password required",
      });

    const user = await UserAuth.findOne({ email });
    if (!user)
      return res.status(401).json({
        success: false,
        message: "No user exists with this email",
      });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
      return res.status(401).json({
        success: false,
        message: "Incorrect password",
      });

    
   const secretKey = new TextEncoder().encode(process.env.JWT_SECRET);

    const tokenPayload = {
      id: user._id,
      name: user.name,
      email: user.email,
      address: user.address,
    };

    const token = await new EncryptJWT(tokenPayload)
      .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
      .setIssuedAt()
      .setExpirationTime("1d")
      .encrypt(secretKey);

    res
      .cookie("jwt", token, {
        httpOnly: true,
        sameSite: "Strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 24 * 60 * 60 * 1000, 
      })
      .status(200)
      .json({
        success: true,
        message: "Login successful!",
        user: {
          name: user.name,
          email: user.email,
          address: user.address,
        },
      });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// ✅ LOGOUT
export const logout = async (req, res) => {
  try {
    res.clearCookie("jwt", {
      httpOnly: true,
      sameSite: "Strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful!",
    });
  } catch (error) {
    console.error("Logout error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Internal server error during logout",
      error: error.message,
    });
  }
};
