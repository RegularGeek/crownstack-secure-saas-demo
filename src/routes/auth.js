import { Router } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const router = Router();

// Demo login (no DB yet)
router.post("/login", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  const token = jwt.sign(
    { email },
    env.jwtSecret,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

export default router;
