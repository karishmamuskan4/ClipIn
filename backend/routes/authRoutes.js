import express from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import protect from "../middleware/auth.js";

const router = express.Router();

//redirecting to google
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

// google callback to frontend
router.get(
  "/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    session: false,
  }),
  (req, res) => {
    // JWT banana
    const token = jwt.sign({ id: req.user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // cookie banana
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // frontend pe redirect karna
    res.redirect(`${process.env.CLIENT_URL}/dashboard`);
  },
);

router.post("/logout", (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ success: true, message: "Logged out" });
});

// get logged in user
router.get("/me", protect, (req, res) => {
  res.status(200).json({ success: true, user: req.user });
});

export default router;
