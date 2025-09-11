// Fixed controllers/userCtrl.js - Key changes marked with comments

const User = require("../model/userModel");
const asyncHandler = require("express-async-handler");
const  generatetoken  = require("../config/jwt");
const jwt = require("jsonwebtoken");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv")

dotenv.config()

const createUser = asyncHandler(async (req, res) => {
  const { username, email, password, mobile } = req.body;
  const findUser = await User.findOne({ email: email });
  if (findUser) {
    throw new Error("User already exists!");
  }
  if (!validator.isEmail(email)) {
    throw new Error("Please enter a valid email");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters");
  } else {
    const hash_password = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, email, password: hash_password, mobile ,Date: Date.now() });

    const token = generatetoken(newUser._id);
    
    // CONSISTENT: Use "token" cookie name like registration
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 3 * 24 * 60 * 60 * 1000,
    });
    
    res.json({ newUser, token, message: "User created successfully!" });
    console.log("User created successfully!");
  }
});

const loginUserCtrl = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const finduser = await User.findOne({ email });
  if (!finduser) {
    throw new Error("User not found, please signup");
  }
  const isPasswordMatched = await bcrypt.compare(password, finduser.password);
  if (!isPasswordMatched) {
    throw new Error("Invalid password");
  }
  if (finduser && isPasswordMatched) {
    const token = generatetoken(finduser?._id);
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, 
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    
    res.json({
      _id: finduser?._id,
      email: finduser?.email,
      username: finduser?.username, // ADDED: Include username
      mobile: finduser?.mobile,     // ADDED: Include mobile
      token: token,
    });
  } else {
    throw new Error("Invalid login credentials");
  }
  console.log(email, password);
});

const googleSignUp = asyncHandler(async (req, res) => {
  try {
    const { username, email } = req.body;
    let user = await User.findOne({ email });
    
    if (!user) {
      const newUser = await User.create({ 
        username, 
        email, 
        password: "google-auth", 
        mobile: "0000000000" 
      });
      user = newUser;
    }
    
    const token = generatetoken(user?._id);
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // Set to true if using HTTPS
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    
    res.json({
      _id: user?._id,
      username: user?.username,
      email: user?.email,
      mobile: user?.mobile,
      token: token,
      message: user ? "User logged in successfully" : "User created successfully"
    });
  } catch (error) {
    throw new Error(error);
  }
});


const getCurrentUser = asyncHandler(async (req, res) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      return res.status(401).json({ message: 'No token found' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    return res.status(401).json({ message: 'Invalid token' });
  }
})

const logout = asyncHandler(async (req, res) => {
  try {
    res.clearCookie("token"); // FIXED: Clear "token" cookie
    console.log("User logged out successfully");
    return res.status(200).json({ message: "User Logout Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error during logout" });
  }
});

module.exports = {
  createUser,
  loginUserCtrl,
  googleSignUp,
  getCurrentUser,
  logout
};