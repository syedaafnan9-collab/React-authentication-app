const User = require("../model/userschema.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// REGISTER USER
const RegisterUser = async (req, res) => {
  console.log("i am in registeruser function")
  try {
    const { username, email, password, phone } = req.body;

    if (!username || !email || !password || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters" });
    }
    const normalizedEmail = email.toLowerCase().trim();

    const existinguser = await User.findOne({
      $or: [{ email: normalizedEmail }, { phone }],
    });

    if (existinguser) {
      return res.status(409).json({
        message: "Email or phone is already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const SavedUser = await User.create({
      username,
      email: normalizedEmail,
      phone,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Register Successful",
      user: {
        id: SavedUser._id,
        username: SavedUser.username,
        email: SavedUser.email,
        phone: SavedUser.phone,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// LOGIN USER
const LoginForm = async (req, res) => {
  console.log("i am in loginform function");
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    const isMatch = user
      ? await bcrypt.compare(password, user.password)
      : false;
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });

    return res.status(200).json({
      message: "Login Successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// GET USER PROFILE
const GetProfile = async (req, res) => {
  console.log("i am in getprofile function...getting profile");
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    console.error("Profile error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = {
  RegisterUser,
  LoginForm,
  GetProfile,
};
