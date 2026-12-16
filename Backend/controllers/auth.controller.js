
import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";

import User from "../model/user.schema.js";

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

// 🍪 Cookie configuration
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite:
    process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// 🔐 Generate our own JWT
const generateAccessToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  return jwt.sign(
    { sub: userId.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// 🟢 Google Login / Register
export const googleAuth = asyncHandler(async (req, res) => {
  const { credential } = req.body;

  // 1️⃣ Validate request
  if (!credential || typeof credential !== "string") {
    return res.status(400).json({
      success: false,
      message: "Google credential is required",
    });
  }

  if (!process.env.GOOGLE_CLIENT_ID) {
    throw new Error("GOOGLE_CLIENT_ID is missing");
  }

  // 2️⃣ Verify Google ID token
  let ticket;

  try {
    ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired Google credential",
    });
  }

  const payload = ticket.getPayload();

  // 3️⃣ Validate Google account details
  if (
    !payload ||
    !payload.sub ||
    !payload.email ||
    !payload.email_verified
  ) {
    return res.status(401).json({
      success: false,
      message: "Google account verification failed",
    });
  }

  const googleId = payload.sub;
  const email = payload.email.toLowerCase().trim();
  const name = payload.name?.trim();

  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Google account name is missing",
    });
  }

  // 4️⃣ Find existing user
  let user = await User.findOne({
    $or: [
      { googleId },
      { email },
    ],
  });

  if (user) {
    // Only verified Google email can be used for account linking
    if (user.email !== email) {
      return res.status(409).json({
        success: false,
        message: "Google account does not match the registered email",
      });
    }

    // Link Google ID if this is an existing account without one
    if (!user.googleId) {
      user.googleId = googleId;
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account has been deactivated",
      });
    }

    user.name = name;
    user.avatar = payload.picture || user.avatar;
    user.isEmailVerified = true;
    user.lastLoginAt = new Date();

    await user.save();
  } else {
    // 5️⃣ Create new user
    user = await User.create({
      googleId,
      name,
      email,
      avatar: payload.picture || "",
      isEmailVerified: true,
      isActive: true,
      lastLoginAt: new Date(),
    });
  }

  // 6️⃣ Generate our backend JWT
  const accessToken = generateAccessToken(user._id);

  // 7️⃣ Store JWT in HTTP-only cookie
  res.cookie("rakshTagToken", accessToken, cookieOptions);

  // 8️⃣ Send safe user details
  return res.status(200).json({
    success: true,
    message: "Google authentication successful",
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      isEmailVerified: user.isEmailVerified,
    },
  });
});

// 🔴 Logout
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("rakshTagToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite:
      process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
});

// 👤 Get logged-in user
export const getCurrentUser = asyncHandler(async (req, res) => {
  // Requires authentication middleware
  const userId = req.user?._id;

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized. Please login first.",
    });
  }

  const user = await User.findById(userId).select(
    "-__v"
  );

  if (!user || !user.isActive) {
    return res.status(401).json({
      success: false,
      message: "User account not found or inactive",
    });
  }

  return res.status(200).json({
    success: true,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      isEmailVerified: user.isEmailVerified,
    },
  });
});
